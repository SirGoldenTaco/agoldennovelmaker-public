/* aGoldenNovelMaker: "Pop out" for the scene and for screens: the preview in its own window at the game's real size. It follows
   what the page shows, and only shows: changing things stays in the main window. */
(function () {
"use strict";
const N = window.N, X = PICS, h = N.h; let w = null, now = null, stage = null;
const up = () => !!w && !w.closed && !!w.document && !!w.document.body, title = () => { if (!up()) return; const [W] = X.size(); w.document.title = (now ? (now.name === "Scene" && window.tl ? tl("Scene") : now.name) + " · " : "") + X.size().join(" × ") + " · " + Math.round((stage ? stage.getBoundingClientRect().width : 0) * w.devicePixelRatio / W * 100) + "%"; };
const fit = () => { if (!up() || !stage) return; const [W, H] = X.size(), k = Math.min(w.innerWidth / W, w.innerHeight / H); stage.style.width = W * k + "px"; if (stage.inner) stage.inner.style.transform = `scale(${k})`; title(); };
const fill = () => { if (!up() || !now) return; stage = now.make(); if (!stage) return; stage.style.borderRadius = "0"; w.document.body.replaceChildren(h("div", { id: "pv" }, stage)); X.fontsTo(w); fit(); };
/* the window's page has the app's own styles, so everything in it looks the same */
const dress = () => { const d = w.document; for (const a of document.documentElement.attributes) d.documentElement.setAttribute(a.name, a.value); d.head.replaceChildren(...[...document.querySelectorAll('link[rel~="stylesheet"],style')].map((e) => { if (e.tagName === "STYLE") { const s = d.createElement("style"); s.textContent = e.textContent; return s; } const l = d.createElement("link"); l.rel = "stylesheet"; l.href = e.href; return l; })); const s = d.createElement("style"); s.textContent = "html,body{margin:0!important;padding:0!important;height:100%!important;min-height:0!important;max-width:none!important;background:#000!important;overflow:hidden!important;zoom:1!important}body:before,body:after{display:none!important}#pv{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none}"; d.head.append(s); };
/* told by the page each time it draws a preview: { name, make() -> the picture } */
N.popFeed = (o) => { now = o; if (up()) fill(); };
N.popStage = () => up() ? stage : null;
N.popOut = () => N.go(async () => { const [W, H] = X.size(); if (!up()) { w = window.open("about:blank", "nmpop"); if (!w) throw new Error("The window couldn't be opened."); dress(); w.addEventListener("resize", fit); X.fontsNew(); } fill(); await N.call("popSize", { w: W, h: H }); fit(); });
N.popEnd = () => { if (up()) w.close(); w = null; stage = null; now = null; };
N.popBtn = () => h("button", { type: "button", class: "ghost", onclick: N.popOut, title: "In its own window, at the game's real size. It follows what you change here." }, "Pop out");
})();
