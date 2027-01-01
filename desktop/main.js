// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, WebContentsView, ipcMain, shell, dialog, protocol } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
if (process.platform === "win32") app.setAppUserModelId("ca.sirgoldentaco.agoldennovelmaker");      // its own Windows app ID (notices, start with Windows)
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const crypto = require("crypto");

const RELEASES = "https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest";
const EXE_NAME = "aGoldenNovelMaker.exe";          // the file to download from a release


let exeAssetUrl = null;


/* pictures, sounds, videos and fonts of the open project, for the page: nmfile://p/<path in the project>. Read only, and only that folder */
protocol.registerSchemesAsPrivileged([{ scheme: "nmfile", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]);
const { Proj } = require("./proj"), { Docs } = require("./docs"), home = require("./home"), { Readable } = require("stream");
const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif", gif: "image/gif", bmp: "image/bmp", svg: "image/svg+xml", ogg: "audio/ogg", opus: "audio/ogg", mp3: "audio/mpeg", wav: "audio/wav", flac: "audio/flac", webm: "video/webm", ogv: "video/ogg", mp4: "video/mp4", ttf: "font/ttf", otf: "font/otf", woff: "font/woff", woff2: "font/woff2" };
async function give(req) {
  try { const u = new URL(req.url), T = tabs.find((t) => t.host === u.hostname); if (!T) return new Response("", { status: 404 }); const p = T.proj.full(decodeURIComponent(u.pathname).slice(1)), e = path.extname(p).slice(1).toLowerCase(); if (!MIME[e]) return new Response("", { status: 403 }); const size = (await fs.promises.stat(p)).size, h = { "Content-Type": MIME[e], "Access-Control-Allow-Origin": "*", "Accept-Ranges": "bytes", "Cache-Control": "no-cache" }; if (e === "svg") h["Content-Security-Policy"] = "default-src 'none'; style-src 'unsafe-inline'; img-src data:";
    const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || ""); if (r && size) { const a = r[1] ? +r[1] : Math.max(0, size - +r[2]), b = r[1] && r[2] ? Math.min(+r[2], size - 1) : size - 1; if (a > b) return new Response("", { status: 416, headers: { "Content-Range": "bytes */" + size } }); return new Response(Readable.toWeb(fs.createReadStream(p, { start: a, end: b })), { status: 206, headers: Object.assign(h, { "Content-Range": `bytes ${a}-${b}/${size}`, "Content-Length": String(b - a + 1) }) }); }
    return new Response(size ? Readable.toWeb(fs.createReadStream(p)) : "", { headers: Object.assign(h, { "Content-Length": String(size) }) });
  } catch { return new Response("", { status: 404 }); }
}

/* every tab is a page of its own with its own project (its folder, its watcher, its Ren'Py check): they run side by side.
   The first one is the window's own page; the others lie over it, and only the one in front is shown */
let mainWin = null, front = 1, last = 1; const tabs = [], docs = new Docs({ get dir() { return app.getPath("userData"); }, netOff: () => home.netOff() });
const makeTab = (id, wc, view) => { const T = { id, host: id === 1 ? "p" : "p" + id, wc, view, name: "", dirty: false, off: false, pop: null, shown: null }; T.tell = (type, data) => { if (!wc.isDestroyed()) wc.send("nm-event", type, data); }; T.proj = new Proj({ id, get files() { return home.files(); }, tell: T.tell, netOff: () => home.netOff() }); T.calls = engine(T); tabs.push(T); return T; };
const same = (a, b) => process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b, open_ = () => tabs.filter((t) => !t.off);
const tellTabs = () => { const list = open_().map((t) => ({ id: t.id, name: t.proj.root ? t.name || path.basename(t.proj.root) : "", root: t.proj.root, dirty: t.dirty })); for (const t of tabs) t.tell("tabs", { list, me: t.id }); };
const fitTab = () => { if (!mainWin || mainWin.isDestroyed()) return; const [width, height] = mainWin.getContentSize(); for (const t of tabs) if (t.view) t.view.setBounds({ x: 0, y: 0, width, height }); };
const goTab = (T) => { if (!T || T.off) return; front = T.id; fitTab(); for (const t of tabs) if (t.view) t.view.setVisible(t === T); T.wc.focus(); saveSession(); };
const newTab = (want, behind) => { let T = tabs.find((t) => t.off); if (open_().length >= 12) throw new Error("Twelve tabs are open already. Close one first."); if (T) { T.off = false; T.want = want || null; if (want) T.wc.reload(); } else { const id = ++last, view = new WebContentsView({ webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true, additionalArguments: ["--nm-tab=p" + id] } }); view.setBackgroundColor("#14161a"); T = makeTab(id, view.webContents, view); T.want = want || null; guardPage(T); view.webContents.on("did-finish-load", () => { if (trayPage) view.webContents.executeJavaScript(trayPage).catch(() => {}); }); mainWin.contentView.addChildView(view); view.setVisible(false); fitTab(); view.webContents.loadFile(path.join(__dirname, "web", "index.html")); } if (!behind) goTab(T); tellTabs(); return T; };
/* its page has saved and let go of the novel */
const goneTab = (T) => { const l = open_(), i = l.indexOf(T); if (l.length < 2 || i < 0) return; T.proj.close(); T.off = true; T.name = ""; T.dirty = false; T.shown = null; if (front === T.id) goTab(l[i + 1] || l[i - 1]); if (T.view) { tabs.splice(tabs.indexOf(T), 1); mainWin.contentView.removeChildView(T.view); setImmediate(() => T.wc.close()); } tellTabs(); saveSession(); };

/* what is open, and the text that isn't in the scripts yet: for after a crash or a power cut. Written whole, then swapped in */
const sure = (p, o) => { try { fs.mkdirSync(path.dirname(p), { recursive: true }); const t = p + ".tmp", f = fs.openSync(t, "w"); try { fs.writeFileSync(f, JSON.stringify(o)); fs.fsyncSync(f); } finally { fs.closeSync(f); } fs.renameSync(t, p); return true; } catch { return false; } }, readJ = (p) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return null; } };
const sesFile = () => path.join(app.getPath("userData"), "session.json"), dfDir = () => path.join(app.getPath("userData"), "Unsaved"), dfFile = (root) => path.join(dfDir(), crypto.createHash("sha1").update(process.platform === "win32" ? root.toLowerCase() : root).digest("hex").slice(0, 16) + ".json");
const draftOf = (root) => { const d = root && readJ(dfFile(root)); return d && d.root && d.files && Object.keys(d.files).length ? d : null; };
let before = null, sesT = 0, sesOn = false; const writeSession = (clean) => { clearTimeout(sesT); sesT = 0; if (!sesOn) return; sure(sesFile(), { clean: !!clean, at: Date.now(), front: Math.max(0, open_().filter((t) => t.proj.root).findIndex((t) => t.id === front)), tabs: open_().filter((t) => t.proj.root).map((t) => ({ root: t.proj.root, name: t.name || path.basename(t.proj.root), view: t.shown })) }); }, saveSession = () => { if (sesOn && !sesT) sesT = setTimeout(() => writeSession(false), 500); };
/* the one file the versions up to 1.8 kept */
const oldDraft = () => { const p = path.join(app.getPath("userData"), "unsaved.json"), d = readJ(p); if (d && d.root && d.files) { for (const k in d.files) if (typeof d.files[k] === "string") d.files[k] = { text: d.files[k], mt: 0 }; if (!sure(dfFile(d.root), Object.assign({ name: path.basename(d.root) }, d))) return; } fs.rmSync(p, { force: true }); };
const readSession = () => { try { oldDraft(); } catch {} const s = readJ(sesFile()), l = ((s && s.tabs) || []).filter((t) => t && t.root && fs.existsSync(path.join(t.root, "game"))); let more = []; try { more = fs.readdirSync(dfDir()).filter((n) => /\.json$/.test(n)).map((n) => readJ(path.join(dfDir(), n))).filter((d) => d && d.root && fs.existsSync(path.join(d.root, "game")) && !l.some((t) => same(t.root, d.root))).map((d) => ({ root: d.root, name: d.name || path.basename(d.root), view: null })); } catch {} const crashed = !!s && !s.clean && l.length > 0; before = { crashed, front: (s && s.front) || 0, tabs: [...l, ...more].slice(0, 12).map((t) => ({ root: String(t.root), name: String(t.name || ""), view: t.view || null, draft: !!draftOf(t.root) })) }; };

/* this app's own settings: the projects opened lately, the Ren'Py folders, and per project its folders and version rule */
const docsDir = () => { try { return app.getPath("documents"); } catch { return app.getPath("home"); } };      // a PC can be without a Documents folder
const cfgFile = () => path.join(app.getPath("userData"), "novelmaker.json"); let C = { recent: [], sdk: [], proj: {}, last: "" };
const load = () => { try { C = Object.assign(C, JSON.parse(fs.readFileSync(cfgFile(), "utf8"))); } catch {} }, save = () => { try { const t = cfgFile() + ".tmp"; fs.writeFileSync(t, JSON.stringify(C, null, 1)); fs.renameSync(t, cfgFile()); } catch {} };
const pick = async (o) => { o.title = require("./i18n-main").t(o.title); const r = await dialog.showOpenDialog(mainWin, Object.assign({ defaultPath: C.last || docsDir() }, o)); return r.canceled ? [] : r.filePaths; };
const shotDir = () => C.shots || path.join(home.files(), "Screenshots");
/* what one tab can ask for */
function engine(T) {
const proj = T.proj, tell = T.tell;
const pc = () => C.proj[proj.root] || (C.proj[proj.root] = {});
const sdks = () => C.sdk.filter((d) => Proj.sdkOk(d)).map((d) => ({ dir: d, ver: proj.version(d).sdk })), wants = () => { const v = proj.root ? proj.version("") : {}; return v.made || v.game || ""; };
const sdkNow = () => { const k = proj.root && pc().sdk; return k && Proj.sdkOk(k) ? k : Proj.sdkBest(sdks(), wants()); };
const addSdk = (l) => { C.sdk = [...l, ...C.sdk.filter((d) => !l.includes(d))]; const p = l.length === 1 ? l[0] : Proj.sdkBest(l.map((d) => ({ dir: d, ver: proj.version(d).sdk })), wants()); C.sdk = [p, ...C.sdk.filter((d) => d !== p)]; if (proj.root) pc().sdk = p; save(); return { dir: p, ver: proj.version(p), files: proj.sdkFiles(p) }; };
const opened = async (p) => { const at = Proj.rootOf(p), o = at && tabs.find((t) => t !== T && !t.off && t.proj.root && same(t.proj.root, at)); if (o) { goTab(o); return { there: o.id, name: path.basename(at) }; } const r = await proj.open(p, ""), k = r.root; T.name = r.name; r.draft = draftOf(k); C.last = path.dirname(k); const want = r.ver.made || r.ver.game; const mine = C.proj[k] || (C.proj[k] = {}); if (mine.sdk && !Proj.sdkOk(mine.sdk)) mine.sdk = ""; if (!mine.sdk && want) mine.sdk = (sdks().find((d) => d.ver === want) || {}).dir || ""; const s = sdkNow(); r.ver = proj.version(s); r.sdk = s; r.sdkFiles = s ? proj.sdkFiles(s) : null; r.set = mine; C.recent = [{ root: k, name: r.name, ver: r.ver.made || r.ver.game || r.ver.sdk, at: Date.now() }, ...C.recent.filter((x) => x.root !== k)].slice(0, 30); save(); tellTabs(); saveSession(); return r; };
return {
  state: async () => ({ recent: C.recent.filter((r) => fs.existsSync(path.join(r.root, "game"))), sdk: C.sdk.filter((d) => Proj.sdkOk(d)).map((d) => ({ dir: d, ver: proj.version(d).sdk })), dir: C.dir || path.join(docsDir(), "Ren'Py projects"), files: home.files(), shots: shotDir(), shotsOwn: !C.shots }),
  pickOpen: async () => { const [p] = await pick({ title: "Pick the project's folder (it has a folder “game” in it)", properties: ["openDirectory"] }); return p ? opened(p) : null; },
  open: async (a) => opened(String(a.root)), forget: async (a) => { C.recent = C.recent.filter((r) => r.root !== a.root); save(); }, close: async () => { proj.close(); T.name = ""; T.dirty = false; T.shown = null; tellTabs(); saveSession(); },
  tabNew: async () => { newTab(); }, tabGo: async (a) => { const l = open_(), i = l.findIndex((t) => t.id === front); goTab(a.by ? l[(i + 1) % l.length] : l.find((t) => t.id === a.id)); }, tabGone: async () => goneTab(T),
  tabShut: async (a) => { const t = open_().find((x) => x.id === a.id); if (t) { if (t.proj.root) goTab(t); t.tell("shut"); } },
  tabState: async (a) => { T.dirty = !!a.dirty; T.shown = proj.root && a.root === proj.root && a.view ? { page: String(a.view.page), cur: String(a.view.cur || ""), mode: String(a.view.mode), tabs: (Array.isArray(a.view.tabs) ? a.view.tabs : []).map(String).slice(0, 40) } : null; tellTabs(); saveSession(); },
  /* the page was drawn new (another language): the same novel again. A tab made for one: that one. The first page of the app: what was open before */
  session: async (a) => { tellTabs(); const w = T.want || (proj.root ? { root: proj.root, view: T.shown } : null); T.want = null; if (w) { proj.close(); return { mine: w }; } if (T.id !== 1 || !before) return null; const ask = before.crashed || before.tabs.some((t) => t.draft); if (!before.tabs.length || !(ask || a.last)) { before = null; sesOn = true; saveSession(); return null; } if (!before.crashed && !a.last) before.tabs = before.tabs.filter((t) => t.draft); return Object.assign({ ask }, before); },
  sessionBack: async () => { const b = before; before = null; sesOn = true; if (!b || !b.tabs.length) return null; const f = Math.min(b.front, b.tabs.length - 1); let go = null; b.tabs.slice(1).forEach((t, i) => { const n = newTab(t, true); if (i + 1 === f) go = n; }); if (go) goTab(go); return b.tabs[0]; },
  sessionNew: async () => { before = null; sesOn = true; saveSession(); },
  /* renpy.exe itself is picked, so it can't be the wrong folder; any folder of it, or one around it, is fine too */
  pickSdk: async () => { const [p] = await pick(process.platform === "win32" ? { title: "Pick renpy.exe in your Ren'Py folder", properties: ["openFile"], filters: [{ name: "renpy.exe", extensions: ["exe"] }] } : { title: "Pick your Ren'Py folder", properties: ["openDirectory"] }); if (!p) return null; const l = Proj.sdkNear(p); if (!l.length) throw new Error("There is no Ren'Py here: pick renpy.exe in the folder you got from renpy.org, such as renpy-8.3.3-sdk."); return addSdk(l); },
  findSdk: async () => { const g = (k) => { try { return app.getPath(k); } catch { return ""; } }, up = []; for (let d = proj.root, i = 0; d && i < 4; i++) { const u = path.dirname(d); if (u === d) break; up.push(u); d = u; } const drives = process.platform === "win32" ? "CDEFGH".split("").map((x) => x + ":\\").filter((x) => fs.existsSync(x)) : ["/opt"], l = await Proj.sdkFind([...up, C.dir, C.last, g("documents"), g("downloads"), g("desktop"), g("home"), ...drives, ...drives.flatMap((d) => ["Games", "Program Files", "Program Files (x86)", "Programs", "Tools", "Dev"].map((n) => path.join(d, n)))].filter(Boolean)); return l.map((d) => ({ dir: d, ver: proj.version(d).sdk, had: C.sdk.includes(d) })); },
  addSdk: async (a) => { if (!Proj.sdkOk(a.dir)) throw new Error("This folder isn't there any more."); return addSdk([a.dir]); },
  useSdk: async (a) => { if (!C.sdk.includes(a.dir)) throw new Error("Add this Ren'Py folder first."); if (proj.root) pc().sdk = a.dir; save(); return { dir: a.dir, ver: proj.version(a.dir), files: proj.sdkFiles(a.dir) }; }, dropSdk: async (a) => { C.sdk = C.sdk.filter((d) => d !== a.dir); for (const k in C.proj) if (C.proj[k].sdk === a.dir) C.proj[k].sdk = ""; save(); },
  setProj: async (a) => { const s = a.set || {}; for (const k of ["paths", "bump", "label", "ver"]) if (k in s) pc()[k] = s[k]; save(); },
  pickDir: async () => { const [p] = await pick({ title: "Where new projects go", properties: ["openDirectory", "createDirectory"] }); if (p) { C.dir = p; save(); } return p || null; }, pickZip: async () => (await pick({ title: "Pick a template", properties: ["openFile"], filters: [{ name: "Zip", extensions: ["zip"] }] }))[0] || null,
  /* the made-up novel as a project of its own; pressed again, the same one opens as it was left */
  sample: async (a) => { const dir = C.dir || path.join(docsDir(), "Ren'Py projects"); fs.mkdirSync(dir, { recursive: true }); const s = await proj.sample(Object.assign({}, a, { dir, sdk: C.sdk[0] || "" })), o = await opened(s.root); o.look = s.look; return o; },
  create: async (a) => { const dir = C.dir || path.join(docsDir(), "Ren'Py projects"); fs.mkdirSync(dir, { recursive: true }); const r = await proj.create(Object.assign({}, a, { dir, sdk: C.sdk[0] || "" })), o = await opened(r.root); o.look = r.look; return o; },
  mine: async (a) => { const d = await proj.mine(a.files); if (a.show) shell.openPath(d); return d; }, find: async (a) => proj.find(a.q),
  list: async () => proj.list(), text: async (a) => proj.text(a.rel), write: async (a) => proj.write(a.rel, String(a.text), a.mt), rename: async (a) => proj.rename(a.rel, a.name),
  bring: async (a) => { let l = a.paths; if (!l) l = await pick({ title: "Bring files into the project", properties: ["openFile", "multiSelections"] }); return l.length ? proj.bring(l.slice(0, 500), a.dir) : []; },
  drop: async (a) => { await shell.trashItem(proj.full(a.rel)); }, show: async (a) => { shell.showItemInFolder(a.rel ? proj.full(a.rel) : path.join(proj.root, "game")); },
  /* the dialogue as a file, where the person wants it; Windows itself asks before one is written over */
  saveText: async (a) => { const e = a.name && /\.csv$/i.test(a.name) ? "csv" : "txt", n = String(a.name || "dialogue").replace(/\.\w+$/, "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").slice(0, 90).trim() || "dialogue", r = await dialog.showSaveDialog(mainWin, { title: require("./i18n-main").t("Save the dialogue"), defaultPath: path.join(docsDir(), n + "." + e), filters: [{ name: e.toUpperCase(), extensions: [e] }] }); if (r.canceled || !r.filePath) return ""; await fs.promises.writeFile(r.filePath, String(a.text), "utf8"); return r.filePath; },
  /* a table back in: as Excel, LibreOffice or Google Sheets saves it (UTF-8, "Unicode text", or Windows' own letters) */
  openTable: async () => { const l = await pick({ title: "Bring corrected dialogue in", properties: ["openFile"], filters: [{ name: "CSV", extensions: ["csv", "tsv", "txt"] }] }); if (!l.length) return null; const st = await fs.promises.stat(l[0]); if (st.size > 5e7) throw new Error("This file is too big for a table of the dialogue."); const b = await fs.promises.readFile(l[0]); let text; if (b[0] === 0xff && b[1] === 0xfe) text = new TextDecoder("utf-16le").decode(b); else if (b[0] === 0xfe && b[1] === 0xff) text = new TextDecoder("utf-16be").decode(b); else try { text = new TextDecoder("utf-8", { fatal: true }).decode(b); } catch (e) { text = new TextDecoder("windows-1252").decode(b); } return { name: path.basename(l[0]), text }; },
  /* a screenshot of the preview: where they go is this app's own setting; a name that is there already gets a number */
  shotSize: async (a) => T.pop.shotSize(a),
  shot: async (a) => { const b = await T.pop.shot(), dir = shotDir(), clean = (s) => String(s || "").replace(/[\\/:*?"<>|\x00-\x1f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60), d = new Date(), z = (n) => String(n).padStart(2, "0"), base = [clean(T.name) || "novel", clean(a.name), d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()), z(d.getHours()) + "." + z(d.getMinutes()) + "." + z(d.getSeconds())].filter(Boolean).join(" ").replace(/^\.+/, ""); await fs.promises.mkdir(dir, { recursive: true }); for (let i = 1; ; i++) { const p = path.join(dir, base + (i > 1 ? " (" + i + ")" : "") + ".png"); try { await fs.promises.writeFile(p, b, { flag: "wx" }); return { file: path.basename(p), path: p, dir }; } catch (e) { if (e.code !== "EEXIST" || i > 200) throw e; } } },
  shotDir: async (a) => { if (a.own) C.shots = ""; else { const [p] = await pick({ title: "Where screenshots go", defaultPath: C.shots || undefined, properties: ["openDirectory", "createDirectory"] }); if (!p) return shotDir(); C.shots = p; } save(); return shotDir(); },
  shotOpen: async () => { fs.mkdirSync(shotDir(), { recursive: true }); const e = await shell.openPath(shotDir()); if (e) throw new Error(e); },
  popSize: async (a) => T.pop ? T.pop.size(a) : 0,
  saveMedia: async (a) => proj.saveMedia(String(a.rel), a.data, a.over === true), keptBack: async (a) => proj.keptBack(String(a.day), String(a.rel)), guiBack: async (a) => proj.guiBack(String(a.day)), tree: async () => proj.tree(),
  kept: async () => proj.kept_(), keptText: async (a) => proj.keptText(a.day, a.rel),
  run: async (a) => { await Promise.race([proj.keepGui().catch(() => {}), new Promise((r) => setTimeout(r, 4000))]); return proj.run(sdkNow(), a.warp); }, calm: async (a) => proj.calm(String(a.rel), sdkNow()), lint: async () => proj.lint(sdkNow()), reports: async () => proj.reports(), reportShow: async (a) => { if (Proj.REPORTS.includes(a.name) && proj.root) shell.showItemInFolder(path.join(proj.root, a.name)); }, launcher: async () => { const e = proj.exe(sdkNow()); if (!e || !e.gui) throw new Error("no-sdk"); shell.openPath(e.gui); },
  docs: async () => docs.load(sdkNow()), docsGet: async () => docs.online((i, n) => tell("docs", [i, n])), docsFind: async (a) => { await docs.load(sdkNow()); return docs.search(a.q, a.n); }, docsPage: async (a) => { await docs.load(sdkNow()); return docs.page(a.page); },
  keepDraft: async (a) => { if (!proj.root || a.root !== proj.root) return; if (!sure(dfFile(a.root), { root: a.root, name: String(a.name || ""), at: a.at, files: a.files })) throw new Error("The unsaved text couldn't be kept aside."); }, draftDone: async (a) => { if (a.root) fs.rmSync(dfFile(String(a.root)), { force: true }); },
  web: async (a) => { if (/^https:\/\/(www\.)?(renpy\.org|github\.com|itch\.io|[\w-]+\.itch\.io)\//.test(a.url)) shell.openExternal(a.url); },
};
}
ipcMain.handle("nm", async (e, name, a) => { const T = tabs.find((t) => t.wc === e.sender); if (!T || !Object.hasOwn(T.calls, name)) return { ok: false, error: "not ready" }; try { return { ok: true, v: await T.calls[name](a || {}) }; } catch (x) { return { ok: false, error: String((x && x.message) || x) }; } });

/* before the window goes: the page hands over what isn't saved yet, and it is offered again at the next start */
let done = false; const keptOne = (T) => new Promise((res) => { if (T.wc.isDestroyed()) return res(); const end = () => { clearTimeout(t); ipcMain.off("nm-kept", got); res(); }, got = (e) => { if (e.sender === T.wc) end(); }, t = setTimeout(end, 3000); ipcMain.on("nm-kept", got); try { T.wc.send("nm-event", "quit"); } catch { end(); } });
async function kept() { if (done || !mainWin || mainWin.isDestroyed()) return; await Promise.all(tabs.map(keptOne)); if (done) return; done = true; writeSession(true); sesOn = false; }

/* the kit's window switches (tray.js) go into the first page by themselves; the other tabs get the same script */
let trayPage = "";
/* links open in the default browser, never inside the app; "Pop out" is the one window a page may open */
const guardPage = (T) => { const wc = T.wc; T.pop = require("./popout").attach(mainWin, (url) => { if (url.startsWith("https://")) shell.openExternal(url); }, path.join(__dirname, "icon.png"), wc);
  wc.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(wc.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault(); if (url.startsWith("https://")) shell.openExternal(url); }); };
function createWindow() {
  const win = new BrowserWindow({ ...require("./frame").opts(), width: 1500, height: 940, minWidth: 360, minHeight: 480, backgroundColor: "#14161a", title: "aGoldenNovelMaker", autoHideMenuBar: true, icon: path.join(__dirname, "icon.png"), webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  mainWin = win; readSession(); guardPage(makeTab(1, win.webContents, null));
  for (const ev of ["resize", "maximize", "unmaximize", "enter-full-screen", "leave-full-screen", "restore", "show"]) win.on(ev, fitTab);
  win.on("focus", () => { const T = tabs.find((t) => t.id === front); if (T && T.view) T.wc.focus(); });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  { const run = win.webContents.executeJavaScript.bind(win.webContents); win.webContents.executeJavaScript = (s, g) => { if (!trayPage && String(s).includes("__trayUi")) trayPage = s; return run(s, g); }; }
  require("./tray").attach(win, { name: "aGoldenNovelMaker", ui: { "row": "card", "spots": [["#nmSetCard", "after"]] } });   // the "Minimize to the system tray" switch
}
app.on("before-quit", (e) => { if (done || !mainWin || mainWin.isDestroyed()) return; e.preventDefault(); kept().then(() => app.quit()); });
app.on("will-quit", () => { for (const t of tabs) t.proj.close(); });

ipcMain.handle("app-version", () => app.getVersion());
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) {
  const x = parts(a), y = parts(b);
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
}
const ghHeaders = (accept) => ({
  Accept: accept,
    "User-Agent": "aGoldenNovelMaker-Windows",
  "X-GitHub-Api-Version": "2022-11-28",
});

ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": "aGoldenNovelMaker" } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  // The portable exe's real location; not set when running unpackaged.
  const target = require("./self").file();          // the exe (Windows) or the AppImage (Linux) you run
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    // GitHub redirects the asset to its file host, which must be fetched without the token.
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": "aGoldenNovelMaker" }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) {
      res = await fetch(res.headers.get("location"));
    }
    if (!res.ok) return { ok: false, error: "http-" + res.status };

    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), "aGoldenNovelMaker-update.exe");
    const out = fs.createWriteStream(tmp);
    // A full or locked disk must fail the update (reported like any other), not crash the app.
    let writeErr = null;
    out.on("error", (err) => { writeErr = err; });
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      if (writeErr) { reader.cancel().catch(() => {}); throw writeErr; }
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value));
      done += value.length;
      if (total) {
        const pct = Math.floor((done * 100) / total);
        if (pct !== last) { last = pct; e.sender.send("update-progress", pct); }
      }
    }
    await new Promise((r, j) => {
      if (writeErr) return j(writeErr);
      out.once("error", j);
      out.end(() => (writeErr ? j(writeErr) : r()));
    });

    await kept();      // what isn't saved yet is kept first
    if (process.platform === "linux") {           // Linux: a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    // Swap the exe once this app has closed, then start the new version.
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== "MZ") { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    const script = path.join(os.tmpdir(), "aGoldenNovelMaker-update.cmd");
    fs.writeFileSync(
      script,
      [
        "@echo off",
        "set tries=0",
        ":wait",
        "timeout /t 1 /nobreak >nul",
        `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`,
        "set /a tries+=1",
        "if %tries% lss 60 goto wait",
        "exit /b 1",
        ":run",
        `start "" "${target}"`,
        `del "${tmp}"`,
        'del "%~f0"',
      ].join("\r\n")
    );
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err && err.syscall ? "write" : "network" };
  }
});

if (!require("./single").claim(app, "aGoldenNovelMaker")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => { const w = mainWin && !mainWin.isDestroyed() ? mainWin : BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.show(); w.focus(); } });
app.whenReady().then(() => { load(); protocol.handle("nmfile", give); createWindow(); });
app.on("window-all-closed", () => app.quit());
