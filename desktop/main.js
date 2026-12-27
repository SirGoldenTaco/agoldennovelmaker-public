// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, shell, dialog, protocol } = require("electron");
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

const RELEASES = "https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest";
const EXE_NAME = "aGoldenNovelMaker.exe";          // the file to download from a release


let exeAssetUrl = null;


/* pictures, sounds, videos and fonts of the open project, for the page: nmfile://p/<path in the project>. Read only, and only that folder */
protocol.registerSchemesAsPrivileged([{ scheme: "nmfile", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]);
const { Proj } = require("./proj"), { Docs } = require("./docs"), home = require("./home"), { Readable } = require("stream");
const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif", gif: "image/gif", bmp: "image/bmp", svg: "image/svg+xml", ogg: "audio/ogg", opus: "audio/ogg", mp3: "audio/mpeg", wav: "audio/wav", flac: "audio/flac", webm: "video/webm", ogv: "video/ogg", mp4: "video/mp4", ttf: "font/ttf", otf: "font/otf", woff: "font/woff", woff2: "font/woff2" };
async function give(req) {
  try { const p = proj.full(decodeURIComponent(new URL(req.url).pathname).slice(1)), e = path.extname(p).slice(1).toLowerCase(); if (!MIME[e]) return new Response("", { status: 403 }); const size = (await fs.promises.stat(p)).size, h = { "Content-Type": MIME[e], "Access-Control-Allow-Origin": "*", "Accept-Ranges": "bytes", "Cache-Control": "no-cache" }; if (e === "svg") h["Content-Security-Policy"] = "default-src 'none'; style-src 'unsafe-inline'; img-src data:";
    const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || ""); if (r && size) { const a = r[1] ? +r[1] : Math.max(0, size - +r[2]), b = r[1] && r[2] ? Math.min(+r[2], size - 1) : size - 1; if (a > b) return new Response("", { status: 416, headers: { "Content-Range": "bytes */" + size } }); return new Response(Readable.toWeb(fs.createReadStream(p, { start: a, end: b })), { status: 206, headers: Object.assign(h, { "Content-Range": `bytes ${a}-${b}/${size}`, "Content-Length": String(b - a + 1) }) }); }
    return new Response(size ? Readable.toWeb(fs.createReadStream(p)) : "", { headers: Object.assign(h, { "Content-Length": String(size) }) });
  } catch { return new Response("", { status: 404 }); }
}

let mainWin = null; const tell = (type, data) => { if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send("nm-event", type, data); };
const proj = new Proj({ get files() { return home.files(); }, tell, netOff: () => home.netOff() }), docs = new Docs({ get dir() { return app.getPath("userData"); }, netOff: () => home.netOff() });

/* this app's own settings: the projects opened lately, the Ren'Py folders, and per project its folders and version rule */
const cfgFile = () => path.join(app.getPath("userData"), "novelmaker.json"); let C = { recent: [], sdk: [], proj: {}, last: "" };
const load = () => { try { C = Object.assign(C, JSON.parse(fs.readFileSync(cfgFile(), "utf8"))); } catch {} }, save = () => { try { const t = cfgFile() + ".tmp"; fs.writeFileSync(t, JSON.stringify(C, null, 1)); fs.renameSync(t, cfgFile()); } catch {} };
const pick = async (o) => { o.title = require("./i18n-main").t(o.title); const r = await dialog.showOpenDialog(mainWin, Object.assign({ defaultPath: C.last || app.getPath("documents") }, o)); return r.canceled ? [] : r.filePaths; };
const pc = () => C.proj[proj.root] || (C.proj[proj.root] = {});
const sdks = () => C.sdk.filter((d) => Proj.sdkOk(d)).map((d) => ({ dir: d, ver: proj.version(d).sdk })), wants = () => { const v = proj.root ? proj.version("") : {}; return v.made || v.game || ""; };
const sdkNow = () => { const k = proj.root && pc().sdk; return k && Proj.sdkOk(k) ? k : Proj.sdkBest(sdks(), wants()); };
const addSdk = (l) => { C.sdk = [...l, ...C.sdk.filter((d) => !l.includes(d))]; const p = l.length === 1 ? l[0] : Proj.sdkBest(l.map((d) => ({ dir: d, ver: proj.version(d).sdk })), wants()); C.sdk = [p, ...C.sdk.filter((d) => d !== p)]; if (proj.root) pc().sdk = p; save(); return { dir: p, ver: proj.version(p), files: proj.sdkFiles(p) }; };
const opened = async (p) => { const r = await proj.open(p, ""), k = r.root; C.last = path.dirname(k); const want = r.ver.made || r.ver.game; const mine = C.proj[k] || (C.proj[k] = {}); if (mine.sdk && !Proj.sdkOk(mine.sdk)) mine.sdk = ""; if (!mine.sdk && want) mine.sdk = (sdks().find((d) => d.ver === want) || {}).dir || ""; const s = sdkNow(); r.ver = proj.version(s); r.sdk = s; r.sdkFiles = s ? proj.sdkFiles(s) : null; r.set = mine; C.recent = [{ root: k, name: r.name, ver: r.ver.made || r.ver.game || r.ver.sdk, at: Date.now() }, ...C.recent.filter((x) => x.root !== k)].slice(0, 30); save(); return r; };
const calls = {
  state: async () => ({ recent: C.recent.filter((r) => fs.existsSync(path.join(r.root, "game"))), sdk: C.sdk.filter((d) => Proj.sdkOk(d)).map((d) => ({ dir: d, ver: proj.version(d).sdk })), dir: C.dir || path.join(app.getPath("documents"), "Ren'Py projects"), files: home.files() }),
  pickOpen: async () => { const [p] = await pick({ title: "Pick the project's folder (it has a folder “game” in it)", properties: ["openDirectory"] }); return p ? opened(p) : null; },
  open: async (a) => opened(String(a.root)), forget: async (a) => { C.recent = C.recent.filter((r) => r.root !== a.root); save(); }, close: async () => { proj.close(); },
  /* renpy.exe itself is picked, so it can't be the wrong folder; any folder of it, or one around it, is fine too */
  pickSdk: async () => { const [p] = await pick(process.platform === "win32" ? { title: "Pick renpy.exe in your Ren'Py folder", properties: ["openFile"], filters: [{ name: "renpy.exe", extensions: ["exe"] }] } : { title: "Pick your Ren'Py folder", properties: ["openDirectory"] }); if (!p) return null; const l = Proj.sdkNear(p); if (!l.length) throw new Error("There is no Ren'Py here: pick renpy.exe in the folder you got from renpy.org, such as renpy-8.3.3-sdk."); return addSdk(l); },
  findSdk: async () => { const g = (k) => { try { return app.getPath(k); } catch { return ""; } }, up = []; for (let d = proj.root, i = 0; d && i < 4; i++) { const u = path.dirname(d); if (u === d) break; up.push(u); d = u; } const drives = process.platform === "win32" ? "CDEFGH".split("").map((x) => x + ":\\").filter((x) => fs.existsSync(x)) : ["/opt"], l = await Proj.sdkFind([...up, C.dir, C.last, g("documents"), g("downloads"), g("desktop"), g("home"), ...drives, ...drives.flatMap((d) => ["Games", "Program Files", "Program Files (x86)", "Programs", "Tools", "Dev"].map((n) => path.join(d, n)))].filter(Boolean)); return l.map((d) => ({ dir: d, ver: proj.version(d).sdk, had: C.sdk.includes(d) })); },
  addSdk: async (a) => { if (!Proj.sdkOk(a.dir)) throw new Error("This folder isn't there any more."); return addSdk([a.dir]); },
  useSdk: async (a) => { if (!C.sdk.includes(a.dir)) throw new Error("Add this Ren'Py folder first."); if (proj.root) pc().sdk = a.dir; save(); return { dir: a.dir, ver: proj.version(a.dir), files: proj.sdkFiles(a.dir) }; }, dropSdk: async (a) => { C.sdk = C.sdk.filter((d) => d !== a.dir); for (const k in C.proj) if (C.proj[k].sdk === a.dir) C.proj[k].sdk = ""; save(); },
  setProj: async (a) => { const s = a.set || {}; for (const k of ["paths", "bump", "label", "ver"]) if (k in s) pc()[k] = s[k]; save(); },
  pickDir: async () => { const [p] = await pick({ title: "Where new projects go", properties: ["openDirectory", "createDirectory"] }); if (p) { C.dir = p; save(); } return p || null; }, pickZip: async () => (await pick({ title: "Pick a template", properties: ["openFile"], filters: [{ name: "Zip", extensions: ["zip"] }] }))[0] || null,
  /* the made-up novel as a project of its own; pressed again, the same one opens as it was left */
  sample: async (a) => { const dir = C.dir || path.join(app.getPath("documents"), "Ren'Py projects"); fs.mkdirSync(dir, { recursive: true }); return opened((await proj.sample(Object.assign({}, a, { dir, sdk: C.sdk[0] || "" }))).root); },
  create: async (a) => { const dir = C.dir || path.join(app.getPath("documents"), "Ren'Py projects"); fs.mkdirSync(dir, { recursive: true }); const r = await proj.create(Object.assign({}, a, { dir, sdk: C.sdk[0] || "" })); return opened(r.root); },
  mine: async (a) => { const d = await proj.mine(a.files); if (a.show) shell.openPath(d); return d; }, find: async (a) => proj.find(a.q),
  list: async () => proj.list(), text: async (a) => proj.text(a.rel), write: async (a) => proj.write(a.rel, String(a.text), a.mt), rename: async (a) => proj.rename(a.rel, a.name),
  bring: async (a) => { let l = a.paths; if (!l) l = await pick({ title: "Bring files into the project", properties: ["openFile", "multiSelections"] }); return l.length ? proj.bring(l.slice(0, 500), a.dir) : []; },
  drop: async (a) => { await shell.trashItem(proj.full(a.rel)); }, show: async (a) => { shell.showItemInFolder(a.rel ? proj.full(a.rel) : path.join(proj.root, "game")); },
  /* the dialogue as a file, where the person wants it; Windows itself asks before one is written over */
  saveText: async (a) => { const e = a.name && /\.csv$/i.test(a.name) ? "csv" : "txt", n = String(a.name || "dialogue").replace(/\.\w+$/, "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").slice(0, 90).trim() || "dialogue", r = await dialog.showSaveDialog(mainWin, { title: require("./i18n-main").t("Save the dialogue"), defaultPath: path.join(app.getPath("documents"), n + "." + e), filters: [{ name: e.toUpperCase(), extensions: [e] }] }); if (r.canceled || !r.filePath) return ""; await fs.promises.writeFile(r.filePath, String(a.text), "utf8"); return r.filePath; },
  /* a table back in: as Excel, LibreOffice or Google Sheets saves it (UTF-8, "Unicode text", or Windows' own letters) */
  openTable: async () => { const l = await pick({ title: "Bring corrected dialogue in", properties: ["openFile"], filters: [{ name: "CSV", extensions: ["csv", "tsv", "txt"] }] }); if (!l.length) return null; const st = await fs.promises.stat(l[0]); if (st.size > 5e7) throw new Error("This file is too big for a table of the dialogue."); const b = await fs.promises.readFile(l[0]); let text; if (b[0] === 0xff && b[1] === 0xfe) text = new TextDecoder("utf-16le").decode(b); else if (b[0] === 0xfe && b[1] === 0xff) text = new TextDecoder("utf-16be").decode(b); else try { text = new TextDecoder("utf-8", { fatal: true }).decode(b); } catch (e) { text = new TextDecoder("windows-1252").decode(b); } return { name: path.basename(l[0]), text }; },
  popSize: async (a) => pop ? pop.size(a) : 0,
  saveMedia: async (a) => proj.saveMedia(String(a.rel), a.data, a.over === true), keptBack: async (a) => proj.keptBack(String(a.day), String(a.rel)), tree: async () => proj.tree(),
  kept: async () => proj.kept_(), keptText: async (a) => proj.keptText(a.day, a.rel),
  run: async (a) => proj.run(sdkNow(), a.warp), lint: async () => proj.lint(sdkNow()), launcher: async () => { const e = proj.exe(sdkNow()); if (!e || !e.gui) throw new Error("no-sdk"); shell.openPath(e.gui); },
  docs: async () => docs.load(sdkNow()), docsGet: async () => docs.online((i, n) => tell("docs", [i, n])), docsFind: async (a) => { await docs.load(sdkNow()); return docs.search(a.q, a.n); }, docsPage: async (a) => { await docs.load(sdkNow()); return docs.page(a.page); },
  keepDraft: async (a) => { fs.writeFileSync(path.join(app.getPath("userData"), "unsaved.json"), JSON.stringify(a)); }, draft: async () => { try { return JSON.parse(fs.readFileSync(path.join(app.getPath("userData"), "unsaved.json"), "utf8")); } catch { return null; } }, draftDone: async () => { fs.rmSync(path.join(app.getPath("userData"), "unsaved.json"), { force: true }); },
  web: async (a) => { if (/^https:\/\/(www\.)?(renpy\.org|github\.com|itch\.io|[\w-]+\.itch\.io)\//.test(a.url)) shell.openExternal(a.url); },
};
ipcMain.handle("nm", async (e, name, a) => { if (!mainWin || e.sender !== mainWin.webContents || !Object.hasOwn(calls, name)) return { ok: false, error: "not ready" }; try { return { ok: true, v: await calls[name](a || {}) }; } catch (x) { return { ok: false, error: String((x && x.message) || x) }; } });

/* before the window goes: the page hands over what isn't saved yet, and it is offered again at the next start */
let done = false; function kept() { return new Promise((res) => { if (done || !mainWin || mainWin.isDestroyed()) return res(); const t = setTimeout(() => { done = true; res(); }, 3000); ipcMain.once("nm-kept", () => { clearTimeout(t); done = true; res(); }); try { mainWin.webContents.send("nm-event", "quit"); } catch { clearTimeout(t); res(); } }); }

let pop = null;
function createWindow() {
  const win = new BrowserWindow({ width: 1500, height: 940, minWidth: 360, minHeight: 480, backgroundColor: "#14161a", title: "aGoldenNovelMaker", autoHideMenuBar: true, icon: path.join(__dirname, "icon.png"), webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  // Links open in the default browser, never inside the app.
  pop = require("./popout").attach(win, (url) => { if (url.startsWith("https://")) shell.openExternal(url); }, path.join(__dirname, "icon.png"));      // "Pop out" is the one window the page may open
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault(); if (url.startsWith("https://")) shell.openExternal(url); });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  mainWin = win;
  require("./tray").attach(win, { name: "aGoldenNovelMaker", ui: { "row": "card", "spots": [["#nmSetCard", "after"]] } });   // the "Minimize to the system tray" switch
}
app.on("before-quit", (e) => { if (done || !mainWin || mainWin.isDestroyed()) return; e.preventDefault(); kept().then(() => app.quit()); });
app.on("will-quit", () => proj.close());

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
