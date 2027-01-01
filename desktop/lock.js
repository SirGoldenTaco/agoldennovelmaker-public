/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* App lock (owner 12-31, mock-up "App lock", pick A): the app opens with a PIN, a pattern or a password, and with Windows Hello
 * or a passkey (a phone, a USB key). Off until it's turned on in Settings → App lock (kit lock.html draws both).
 *   require("./lock").wire(tray, win)      (tray.js does it; the page asks with trayOpt({ __x: "lock", v: { do, … } }))
 * What it is: a curtain. It keeps somebody at your PC out of the app's window; it does not encrypt the files on the disk, and
 * whoever can open your Settings folder can take it away. It says so in Settings.
 * The PIN itself is never kept: only a slow fingerprint of it (scrypt), and that locked to this Windows account when Windows
 * can (safeStorage). The page never learns whether a PIN is right other than by asking here; wrong tries wait, also after a
 * restart. A passkey is asked for in a small window of its own, with an address only this app has; the answer is checked here. */
"use strict";
const { app, BrowserWindow, Notification, powerMonitor, safeStorage, session } = require("electron"), crypto = require("crypto"), fs = require("fs"), path = require("path");
const FREE = 5, LONGEST = 3600e3, KINDS = ["pin", "pattern", "password"], AFTER = [0, 1, 5, 15, 30, 60], ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ";
let win = null, D = null, locked = false, seen = Date.now(), busy = null, wired = false, asking = null;
const file = () => path.join(app.getPath("userData"), "app-lock.bin"), b64u = (b) => Buffer.from(b).toString("base64url"), un = (s) => Buffer.from(String(s), "base64url");

function load() {
  try {
    const b = fs.readFileSync(file()); let t = ""; if (b[0] === 1) t = safeStorage.decryptString(b.subarray(1)); else t = b.subarray(1).toString("utf8"); const d = JSON.parse(t);
    if (d && KINDS.includes(d.kind) && d.hash) D = Object.assign({ keys: [], after: 5, tray: false, fails: 0, till: 0 }, d);
  } catch { D = null; }      // not there, or brought over from another PC or account (it can't be read here): no lock, and Settings shows it's off
}
function save() {
  if (!D) { try { fs.rmSync(file(), { force: true }); } catch {} return; } const t = JSON.stringify(D); let b; try { b = safeStorage.isEncryptionAvailable() ? Buffer.concat([Buffer.from([1]), safeStorage.encryptString(t)]) : null; } catch {} if (!b) b = Buffer.concat([Buffer.from([0]), Buffer.from(t)]);
  const f = file(); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + ".new", b); fs.renameSync(f + ".new", f);
}
const slow = (secret, salt) => new Promise((ok, no) => crypto.scrypt(String(secret).normalize("NFKC"), salt, 32, { N: 32768, r: 8, p: 1, maxmem: 64e6 }, (e, k) => (e ? no(e) : ok(k))));
async function keep(secret) { const salt = crypto.randomBytes(16); return { salt: b64u(salt), hash: b64u(await slow(secret, salt)) }; }
const same = async (secret, o) => !!o && crypto.timingSafeEqual(await slow(secret, un(o.salt)), un(o.hash));
const fits = (kind, s) => (kind === "pin" ? /^\d{4,12}$/.test(s) : kind === "pattern" ? /^[1-9]{4,9}$/.test(s) && new Set(s).size === s.length : kind === "password" ? s.length >= 6 && s.length <= 200 : false);
const code = () => { let t = ""; while (t.length < 12) { const r = crypto.randomBytes(1)[0]; if (r < 240) t += ABC[r % 24]; } return t.replace(/(.{4})(?=.)/g, "$1-"); }, norm = (c) => String(c).toUpperCase().replace(/[^A-Z]/g, "");

/** how long still, in ms; a clock that was set back can't make it longer than the longest wait */
function waits() { if (!D || !D.till) return 0; const n = D.till - Date.now(); if (n > LONGEST) { D.till = Date.now() + LONGEST; return LONGEST; } return Math.max(0, n); }
/** one try at a time; a wrong one counts before the answer goes back */
async function tried(check) {
  const w = waits(); if (w) return { ok: false, wait: w }; if (busy) return { ok: false, busy: true };
  busy = check(); let good = false; try { good = await busy; } finally { busy = null; } if (!D) return { ok: false };
  if (good) { if (D.fails) { D.fails = 0; D.till = 0; save(); } return { ok: true }; } D.fails++; if (D.fails >= FREE) D.till = Date.now() + Math.min(LONGEST, 30e3 * 2 ** (D.fails - FREE)); save(); return { ok: false, wrong: true, left: Math.max(0, FREE - D.fails), wait: waits() };
}
const view = () => ({ ok: true, on: !!D, locked: !!D && locked, kind: D ? D.kind : "", len: D && D.kind === "pin" ? D.len || 0 : 0, keys: D ? D.keys.map((k) => ({ id: k.id, name: k.name, at: k.at })) : [], after: D ? D.after : 5, tray: D ? D.tray : false, wait: waits(), set: D ? D.at : 0 });
const tell = () => { try { if (win && !win.isDestroyed()) win.webContents.executeJavaScript("window.agLockTold&&agLockTold()").catch(() => {}); } catch {} };
function lock() { if (!D || locked) return; locked = true; tell(); }
function open() { locked = false; seen = Date.now(); tell(); }

/* ---- passkeys: one small window on an address only this app has; nothing goes over the internet for it */
const host = () => app.getName().toLowerCase().replace(/ private$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".localhost", origin = () => "https://" + host();
const PAGE = (t) => `<!doctype html><meta charset=utf-8><meta http-equiv=Content-Security-Policy content="default-src 'none';style-src 'unsafe-inline'"><title>${t}</title><style>body{margin:0;height:100vh;display:grid;place-items:center;text-align:center;background:#14161a;color:#e8e6df;font:15px/1.5 "Segoe UI",system-ui,sans-serif}small{color:#9a9aa0}</style><div>${t}<br><small>Windows asks you in its own window.</small></div>`;
async function webauthn(run, title) {
  if (asking) return null; const ses = session.fromPartition("aglock-" + Date.now(), { cache: false }); ses.protocol.handle("https", (q) => new Response(new URL(q.url).host === host() ? PAGE(title) : "", { status: new URL(q.url).host === host() ? 200 : 404, headers: { "content-type": "text/html; charset=utf-8" } }));
  const up = win && !win.isDestroyed() && win.isVisible(), w = asking = new BrowserWindow({ width: 420, height: 190, parent: up ? win : undefined, modal: !!up, show: !process.env.AG_TEST, resizable: false, minimizable: false, maximizable: false, fullscreenable: false, title: app.getName(), backgroundColor: "#14161a", webPreferences: { session: ses, sandbox: true, contextIsolation: true, nodeIntegration: false, devTools: !!process.env.AG_TEST } });
  w.setMenu(null); w.webContents.setWindowOpenHandler(() => ({ action: "deny" })); w.webContents.on("will-navigate", (e) => e.preventDefault()); const gone = new Promise((r) => w.once("closed", () => r(null)));
  try { await w.loadURL(origin() + "/"); if (exports._ready) await exports._ready(w); w.focus(); return await Promise.race([gone, w.webContents.executeJavaScript(run, true).catch((e) => ({ err: String(e && e.message) })), new Promise((r) => setTimeout(r, 130e3, null))]); } catch (e) { return { err: String(e && e.message) }; } finally { asking = null; if (!w.isDestroyed()) w.destroy(); }
}
const JS = `const un=(s)=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),(c)=>c.charCodeAt(0)),en=(b)=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\\+/g,"-").replace(/\\//g,"_").replace(/=+$/,"");`;
function clientOk(j, type, chal) { const c = JSON.parse(un(j).toString("utf8")); return c.type === type && c.challenge === chal && c.origin === origin() && !c.crossOrigin; }
/** the first 37 bytes: whose key it is for, and that a person was there (1) and was recognised (4) */
const authOk = (a) => a.length >= 37 && crypto.timingSafeEqual(a.subarray(0, 32), crypto.createHash("sha256").update(host()).digest()) && (a[32] & 5) === 5;
async function addKey(name) {
  const chal = b64u(crypto.randomBytes(32)), o = { c: chal, u: b64u(crypto.randomBytes(16)), rp: host(), n: app.getName(), x: D.keys.map((k) => k.id) };
  const r = await webauthn(`(async()=>{${JS}const o=${JSON.stringify(o)};const k=await navigator.credentials.create({publicKey:{challenge:un(o.c),rp:{id:o.rp,name:o.n},user:{id:un(o.u),name:o.n,displayName:o.n},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{userVerification:"required",residentKey:"discouraged"},excludeCredentials:o.x.map((i)=>({type:"public-key",id:un(i)})),timeout:120000,attestation:"none"}});const a=k.response;return{id:k.id,j:en(a.clientDataJSON),a:en(a.getAuthenticatorData()),p:en(a.getPublicKey()),g:a.getPublicKeyAlgorithm(),t:a.getTransports?a.getTransports():[],at:k.authenticatorAttachment||""}})()`, "Add a passkey");
  if (!r || r.err || !D) return no(r); if (!clientOk(r.j, "webauthn.create", chal) || !authOk(un(r.a)) || ![-7, -257].includes(r.g)) return { ok: false, why: "bad" }; crypto.createPublicKey({ key: un(r.p), format: "der", type: "spki" });
  D.keys.push({ id: r.id, pub: r.p, t: (r.t || []).filter((t) => /^[a-z-]{2,12}$/.test(t)).slice(0, 6), name: String(name || "").trim().slice(0, 40) || (r.at === "platform" ? "Windows Hello" : "Passkey"), at: Date.now() }); save(); return view();
}
async function askKey() {
  if (!D || !D.keys.length) return { ok: false, why: "none" }; const chal = b64u(crypto.randomBytes(32)), o = { c: chal, rp: host(), l: D.keys.map((k) => ({ id: k.id, t: k.t })) };
  const r = await webauthn(`(async()=>{${JS}const o=${JSON.stringify(o)};const k=await navigator.credentials.get({publicKey:{challenge:un(o.c),rpId:o.rp,userVerification:"required",timeout:120000,allowCredentials:o.l.map((x)=>Object.assign({type:"public-key",id:un(x.id)},x.t.length?{transports:x.t}:{}))}});const a=k.response;return{id:k.id,j:en(a.clientDataJSON),a:en(a.authenticatorData),s:en(a.signature)}})()`, "Open " + app.getName());
  if (!r || r.err || !D) return no(r); const k = D.keys.find((x) => x.id === r.id); if (!k || !clientOk(r.j, "webauthn.get", chal) || !authOk(un(r.a))) return { ok: false, why: "bad" };
  const good = crypto.verify("sha256", Buffer.concat([un(r.a), crypto.createHash("sha256").update(un(r.j)).digest()]), crypto.createPublicKey({ key: un(k.pub), format: "der", type: "spki" }), un(r.s)); return good ? { ok: true } : { ok: false, why: "bad" };
}
const no = (r) => ({ ok: false, why: !r || /NotAllowed|timed out|not allowed|abort/i.test(r.err) ? "cancel" : /InvalidState|already registered/i.test(r.err) ? "twice" : /NotSupported|SecurityError|undefined/i.test(r.err) ? "not" : "bad" });

/* ---- what the page may ask */
const OPS = {
  state: () => view(), touch: () => { if (!locked) seen = Date.now(); return { ok: true }; }, lock: () => { lock(); return view(); },
  open: async (v) => { if (!D || !locked) return { ok: true }; const s = String(v.secret || ""), r = await tried(() => same(s, D)); if (r.ok) open(); return r; },
  key: async () => { if (!D || !locked) return { ok: true }; const r = await askKey(); if (r.ok) { D.fails = 0; D.till = 0; save(); open(); } return r; },
  /** the code from the paper: it opens the app and takes the lock off, so that a new PIN can be picked */
  forgot: async (v) => { if (!D) return { ok: true }; const c = norm(v.code); const r = await tried(() => same(c, D.back)); if (r.ok) { D = null; save(); open(); } return r; },
  set: async (v) => {
    if (locked || !KINDS.includes(v.kind) || !fits(v.kind, String(v.secret || ""))) return { ok: false, why: "fit" }; if (D) { const r = await tried(() => same(String(v.now || ""), D)); if (!r.ok) return r; }
    const c = D ? "" : code(), h = await keep(v.secret), back = D ? D.back : await keep(norm(c)); D = Object.assign({ keys: [], after: 5, tray: false }, D || {}, h, { kind: v.kind, len: v.kind === "pin" ? String(v.secret).length : 0, back, fails: 0, till: 0, at: Date.now() }); seen = Date.now(); save(); return Object.assign(view(), { code: c });
  },
  check: async (v) => { if (!D || locked) return { ok: false }; return tried(() => same(String(v.now || ""), D)); },
  off: async (v) => { if (!D || locked) return { ok: !D }; const r = await tried(() => same(String(v.now || ""), D)); if (r.ok) { D = null; save(); } return r.ok ? view() : r; },
  code: async (v) => { if (!D || locked) return { ok: false }; const r = await tried(() => same(String(v.now || ""), D)); if (!r.ok) return r; const c = code(); D.back = await keep(norm(c)); save(); return Object.assign(view(), { code: c }); },
  opt: (v) => { if (!D || locked) return { ok: false }; if (AFTER.includes(v.after)) D.after = v.after; if (typeof v.tray === "boolean") D.tray = v.tray; save(); return view(); },
  keyAdd: async (v) => { if (!D || locked) return { ok: false }; const r = await tried(() => same(String(v.now || ""), D)); return r.ok ? addKey(v.name) : r; }, keyDel: (v) => { if (!D || locked) return { ok: false }; D.keys = D.keys.filter((k) => k.id !== v.id); save(); return view(); },
};
exports.wire = (tray, w) => {
  win = w; w.on("hide", () => { if (D && D.tray) lock(); }); if (wired) return; wired = true; load(); locked = !!D;
  tray.extend("lock", async (v, sender) => { if (!v || !Object.prototype.hasOwnProperty.call(OPS, v.do) || !win || win.isDestroyed() || sender !== win.webContents) return null; try { return await OPS[v.do](v); } catch (e) { return { ok: false, why: "bad" }; } });
  setInterval(() => { if (D && D.after && !locked && Date.now() - seen > D.after * 60e3) lock(); }, 5000).unref(); for (const e of ["lock-screen", "suspend"]) powerMonitor.on(e, () => { if (D && D.tray) lock(); });
  // a notice while it's locked says that there is something, not what
  try { const P = Notification.prototype, show = P.show; P.show = function () { if (D && locked) try { this.title = app.getName(); this.body = "Something new. Open the app to see it."; if (this.subtitle) this.subtitle = ""; } catch {} return show.call(this); }; } catch {}
};
exports.locked = () => !!D && locked; exports._ = { get D() { return D; }, OPS, exp: exports };
