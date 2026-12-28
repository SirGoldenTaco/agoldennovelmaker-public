/* aGoldenNovelMaker: "Pop out" for the scene and for screens: the preview in its own window at the game's real size. It follows
   what the page shows, and only shows: changing things stays in the main window. */
(function () {
"use strict";
const N = window.N, X = PICS, h = N.h; let w = null, now = null, stage = null;
const up = () => !!w && !w.closed && !!w.document && !!w.document.body, title = () => { if (!up()) return; const [W] = X.size(); w.document.title = (now ? (now.name === "Scene" && window.tl ? tl("Scene") : now.name) + " · " : "") + X.size().join(" × ") + " · " + Math.round((stage ? stage.getBoundingClientRect().width : 0) * w.devicePixelRatio / W * 100) + "%"; };
const fit = () => { if (!up() || !stage) return; const [W, H] = X.size(), k = Math.min(w.innerWidth / W, w.innerHeight / H); stage.style.width = W * k + "px"; if (stage.inner) stage.inner.style.transform = `scale(${k})`; title(); };
const fill = () => { if (!up() || !now) return; stage = now.make(); if (!stage) return; X.unfit(stage); stage.style.borderRadius = "0"; w.document.body.replaceChildren(h("div", { id: "pv" }, stage)); X.fontsTo(w); fit(); };
/* the window's page has the app's own styles, so everything in it looks the same */
const dress = (w) => { const d = w.document; for (const a of document.documentElement.attributes) d.documentElement.setAttribute(a.name, a.value); d.head.replaceChildren(...[...document.querySelectorAll('link[rel~="stylesheet"],style')].map((e) => { if (e.tagName === "STYLE") { const s = d.createElement("style"); s.textContent = e.textContent; return s; } const l = d.createElement("link"); l.rel = "stylesheet"; l.href = e.href; return l; })); const s = d.createElement("style"); s.textContent = "html,body{margin:0!important;padding:0!important;height:100%!important;min-height:0!important;max-width:none!important;background:#000!important;overflow:hidden!important;zoom:1!important}body:before,body:after{display:none!important}#pv{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none}"; d.head.append(s); };
/* told by the page each time it draws a preview: { name, make() -> the picture } */
N.popFeed = (o) => { now = o; if (up()) fill(); };
N.popStage = () => up() ? stage : null;
N.popOut = () => N.go(async () => { const [W, H] = X.size(); if (!up()) { w = window.open("about:blank", "nmpop"); if (!w) throw new Error("The window couldn't be opened."); dress(w); w.addEventListener("keydown", key); w.addEventListener("resize", fit); } fill(); await N.call("popSize", { w: W, h: H }); fit(); });
N.popEnd = () => { if (up()) w.close(); w = null; stage = null; now = null; };
/* a screenshot: the picture as it is now, drawn once more at the game's own size where nobody sees it */
let busy = false; const key = (e) => { if (!N.root || !N.keys.is(e, "shot")) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat && !document.querySelector(".nmdlg,#agpop")) N.shot(); };
const soon = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
const ready = async (s, at, live) => { const d = s.document, V = live ? [...live.querySelectorAll("video")] : []; await soon(Promise.all([d.fonts.ready, ...[...at.querySelectorAll("img")].map((i) => i.decode().catch(() => {})), ...[...at.querySelectorAll("video")].map((v, i) => new Promise((r) => { v.pause(); v.addEventListener("seeked", r, { once: true }); v.addEventListener("error", r, { once: true }); const go = () => { v.currentTime = V[i] ? V[i].currentTime : 0.01; }; v.readyState ? go() : v.addEventListener("loadedmetadata", go, { once: true }); }))]), 4000); };
const say = (t) => window.tl ? tl(t) : t;
N.shot = () => N.go(async () => { if (busy) return; const live = document.querySelector("#nmV .nmstage .stg"); if (!now || !(up() || (live && /^(story|screens)$/.test(N.page)))) return N.say("Open a screen, or a line of the story with a scene, first: its picture is what is saved.", 1); busy = true; let s = null;
  try { const [W, H] = X.size(), f = now; s = window.open("about:blank", "nmshot"); if (!s) throw new Error("The picture couldn't be made."); dress(s); const at = f.make(); if (!at) return; X.unfit(at); at.style.borderRadius = "0"; at.style.background = "#000"; for (const e of at.querySelectorAll(".pt.on")) e.classList.remove("on"); s.document.body.replaceChildren(h("div", { id: "pv", style: "place-items:start" }, at)); X.fontsTo(s); await N.call("shotSize", { w: W, h: H }); const k = s.innerWidth / W; at.style.width = W * k + "px"; if (at.inner) at.inner.style.transform = `scale(${k})`; if (f.pose) f.pose(at); await ready(s, at, live); if (f.pose) f.pose(at); await new Promise((r) => setTimeout(r, 60)); const r = await N.call("shot", { name: f.file || f.name }); N.say(say("Screenshot saved") + (r && r.file ? ": " + r.file : "")); return r; }
  finally { busy = false; if (s && !s.closed) s.close(); } });
addEventListener("keydown", key, true);
N.shotBtn = () => h("button", { type: "button", class: "ghost", onclick: () => N.shot(), title: say("Saves this picture at the game's real size") + (N.keys.text("shot") ? " (" + N.keys.text("shot") + ")" : "") }, "Screenshot");
N.popBtn = () => h("button", { type: "button", class: "ghost", onclick: N.popOut, title: "In its own window, at the game's real size. It follows what you change here." }, "Pop out");
})();
