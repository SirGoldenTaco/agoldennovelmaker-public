/* The preview (a scene or a screen) in a window of its own, at the game's real size: one dot of the game is one dot of the
 * monitor, or as big as fits. The page makes what is in it (web/popout.js); this gives it a window. It goes with the main one. */
"use strict";
const { screen } = require("electron"), NAME = "nmpop";
exports.attach = (win, more, icon, wc) => {
  wc = wc || win.webContents;
  let pop = null; const gone = () => { if (pop && !pop.isDestroyed()) pop.destroy(); pop = null; };
  wc.setWindowOpenHandler((d) => d.frameName === NAME && d.url === "about:blank" ? { action: "allow", overrideBrowserWindowOptions: { show: false, width: 960, height: 540, minWidth: 240, minHeight: 160, useContentSize: true, backgroundColor: "#000000", autoHideMenuBar: true, title: "Preview", icon, skipTaskbar: false } } : (more && more(d.url), { action: "deny" }));
  wc.on("did-create-window", (w, d) => { if (d.frameName !== NAME) return; gone(); pop = w; w.removeMenu(); w.webContents.setWindowOpenHandler(() => ({ action: "deny" })); w.webContents.on("will-navigate", (e) => e.preventDefault()); w.webContents.on("before-input-event", (e, k) => { if (k.type !== "keyDown") return; if (k.key === "F11") { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); } else if (k.key === "Escape") { if (w.isFullScreen()) w.setFullScreen(false); else w.close(); e.preventDefault(); } }); w.on("closed", () => { if (pop === w) pop = null; }); });
  win.on("hide", gone); win.on("closed", gone); wc.once("destroyed", gone); wc.on("did-start-navigation", (d) => { if (d.isMainFrame && !d.isSameDocument) gone(); });
  /* { w, h }: the game's size -> how much of it fits (1 = its real size) */
  return { size: (a, unseen) => { const W = Math.max(64, Math.min(16384, +a.w || 1280)), H = Math.max(64, Math.min(16384, +a.h || 720)); if (!pop || pop.isDestroyed()) return 0; const d = screen.getDisplayMatching(win.getBounds()), r = d.workArea, f = d.scaleFactor || 1, fr = pop.getSize(), co = pop.getContentSize(), ew = Math.max(0, fr[0] - co[0]), eh = Math.max(0, fr[1] - co[1]), k = Math.min(1, (r.width - ew) / (W / f), (r.height - eh) / (H / f)), w = Math.round(W / f * k), h = Math.round(H / f * k); if (pop.isFullScreen()) pop.setFullScreen(false); if (pop.isMaximized()) pop.unmaximize(); pop.setContentSize(w, h); pop.setPosition(Math.round(r.x + (r.width - w - ew) / 2), Math.round(r.y + (r.height - h - eh) / 2)); if (!unseen) { pop.show(); pop.focus(); } return k; }, get win() { return pop; } };
};
