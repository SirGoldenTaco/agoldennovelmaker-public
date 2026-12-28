/* aGoldenNovelMaker: every key of the app in one list, and "Keys" in Settings where they are changed.
   A key is kept as "Ctrl+Alt+Shift+K"; two keys for one thing are parted by "|". */
(function () {
"use strict";
const N = window.N, h = N.h, btn = N.btn, tr = (s, ...a) => window.tl ? tl(s, ...a) : s.replace(/\{(\d)\}/g, (_, i) => a[i - 1]);
const ALL = [["Everywhere", [["save", "Save", "Ctrl+S"], ["undo", "Undo", "Ctrl+Z"], ["redo", "Redo", "Ctrl+Y|Ctrl+Shift+Z"], ["find", "Go to…", "Ctrl+P"], ["findall", "Find in all scripts", "Ctrl+Shift+F"], ["run", "▶ Run", "F5"], ["tabnew", "New tab", "Ctrl+T"], ["tabshut", "Close the tab", "Ctrl+W"], ["tabnext", "Next tab", "Ctrl+Tab"]]],
  ["Screens", [["left", "Move a part left", "ArrowLeft"], ["right", "Move a part right", "ArrowRight"], ["up", "Move a part up", "ArrowUp"], ["down", "Move a part down", "ArrowDown"], ["play", "Play or pause", "Space"], ["copy", "Make a copy", "Ctrl+D"], ["remove", "Remove", "Delete"], ["letgo", "Let go of the part", "Escape"]]],
  ["Code", [["suggest", "Suggest words", "Ctrl+Space"], ["seek", "Find", "Ctrl+F"], ["swap", "Replace", "Ctrl+H"], ["line", "Go to a line", "Ctrl+G"], ["next", "Mark the next same word", "Ctrl+D"], ["comment", "Comment on or off", "Ctrl+/"], ["lineup", "Move the line up", "Alt+ArrowUp"], ["linedown", "Move the line down", "Alt+ArrowDown"]]]];
const LIST = ALL.flatMap((g) => g[1]), AREA = Object.fromEntries(ALL.flatMap((g, i) => g[1].map((a) => [a[0], i]))), DIR = { left: [0, -1], right: [0, 1], up: [1, -1], down: [1, 1] }, FIRST = { mid: "Shift", big: "Ctrl", wheel: "Shift", free: "Alt" };
/* typing, copying, moving through the page, the text size */
const TAKEN = /^(Ctrl\+)?(Shift\+)?(Tab|Enter)$|^Ctrl\+[CVXA0=+-]$|^Alt\+F4$/, FREE = /^(Ctrl|Alt)\+|^(Shift\+)?F\d+$/;
let own = {}; try { own = JSON.parse(localStorage.getItem("nm-keys")) || {}; } catch (e) {}
const keep = () => { try { localStorage.setItem("nm-keys", JSON.stringify(own)); } catch (e) {} };
const first = (id) => LIST.find((a) => a[0] === id)[2], label = (id) => LIST.find((a) => a[0] === id)[1], get = (id) => (typeof own[id] === "string" ? own[id] : first(id)).split("|").filter(Boolean), pick = (k) => typeof own[k] === "string" ? own[k] : FIRST[k];
const plain = (e) => { let k = e.key || ""; if (/^(Control|Shift|Alt|AltGraph|Meta|OS|Dead|Unidentified|Process|CapsLock|NumLock|ScrollLock|\|)$/.test(k)) return ""; if (/^Digit\d$/.test(e.code || "")) k = e.code.slice(5); return k === " " ? "Space" : k.length === 1 ? k.toUpperCase() : k; };
const name = (e) => { const k = plain(e); return k && (e.ctrlKey || e.metaKey ? "Ctrl+" : "") + (e.altKey ? "Alt+" : "") + (e.shiftKey ? "Shift+" : "") + k; };
const SIGN = { ArrowLeft: "←", ArrowRight: "→", ArrowUp: "↑", ArrowDown: "↓", Escape: "Esc" }, show = (c) => { const m = /^(Ctrl\+)?(Alt\+)?(Shift\+)?(.+)$/.exec(c); return [m[1] && tr("Ctrl"), m[2] && "Alt", m[3] && tr("Shift"), SIGN[m[4]] || (m[4].length > 1 ? tr(m[4]) : m[4])].filter(Boolean).join(" + "); };
const typing = (e) => !!(e.target && e.target.closest && e.target.closest("input,textarea,select,[contenteditable]"));
/* does this key press mean this? A key without Ctrl or Alt never works while something is being typed */
const is = (e, id) => { const n = name(e); return !!n && get(id).includes(n) && !(typing(e) && (!FREE.test(n) || e.getModifierState && e.getModifierState("AltGraph"))); };
/* how far a press goes, in hundredths; 0: not with these keys held */
const step = (e) => { const d = [(e.ctrlKey || e.metaKey) && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift"].filter(Boolean); return !d.length ? 1 : d.includes(pick("big")) && d.every((x) => x === pick("big") || x === pick("mid")) ? 50 : d.length === 1 && d[0] === pick("mid") ? 10 : 0; };
const dir = (e) => { const k = plain(e), id = k && Object.keys(DIR).find((i) => get(i).includes(k)); return id ? DIR[id] : null; };
const uses = (id) => get(id).flatMap((k) => DIR[id] ? [k, pick("mid") + "+" + k, pick("big") + "+" + k] : [k]);
/* Screens and Code are never open together: they may use the same key */
const clash = (id, key) => { const mine = DIR[id] ? [key, pick("mid") + "+" + key, pick("big") + "+" + key] : [key]; return LIST.map((a) => a[0]).find((o) => o !== id && !(AREA[o] && AREA[id] && AREA[o] !== AREA[id]) && uses(o).some((k) => mine.includes(k))); };
const put = (id, key) => { if (key === null) delete own[id]; else own[id] = key; keep(); page(); paint(); };
const take = (id, key) => { let o; while ((o = clash(id, key))) own[o] = DIR[o] || DIR[id] ? "" : get(o).filter((k) => k !== key).join("|"); put(id, key); };

const ask = (id) => { const now = h("div", { class: "nmkey", tabindex: "-1", "data-no-t": true }, get(id).map(show).join(" / ") || "…"), msg = h("p", { class: "hint", role: "status" }), over = btn("Use it here instead", () => { const k = over.key; end(); take(id, k); }, "gold"); over.hidden = true;
  const end = () => { removeEventListener("keydown", press, true); box.end(); }, set = (key) => { const o = clash(id, key); now.textContent = show(key); over.hidden = !o; if (!o) { end(); return put(id, key); } over.key = key; msg.textContent = tr("{1} is already used by: {2}", show(key), tr(label(o))); };
  const press = (e) => { if (e.key === "Escape" || e.key === "Tab" || (e.target.closest && e.target.closest(".nmdlg button") && /^(Enter| )$/.test(e.key))) return; e.preventDefault(); e.stopImmediatePropagation(); const k = DIR[id] ? plain(e) : name(e); if (!k || e.repeat) return; if (TAKEN.test(k) || AREA[id] === 2 && !FREE.test(k)) { now.textContent = show(k); over.hidden = true; msg.textContent = "This key is needed for typing, copying or the text size."; return; } set(k); };
  const box = N.box(tr(label(id)), [h("p", null, DIR[id] ? "Press the new key." : "Press the new key, with Ctrl, Shift or Alt if you like."), now, msg], [over, btn("No key", () => { end(); put(id, ""); }), btn("Default key", () => { const l = first(id).split("|"), o = l.some((k) => clash(id, k)); if (o && l.length === 1) return set(l[0]); end(); if (o) for (const k of l) take(id, k); put(id, null); }), btn("Cancel", () => end())]); box.cancel = end; addEventListener("keydown", press, true); now.focus(); };
const mods = (k, other) => N.select("key-" + k, pick(k), ["Shift", "Ctrl", "Alt"].map((m) => [m, m]), (v) => { const was = Object.assign({}, own); if (pick(other) === v) own[other] = pick(k); own[k] = v; const o = Object.keys(DIR).flatMap((d) => get(d).map((x) => clash(d, x))).find((x) => x && !DIR[x]); if (o) { own = was; N.say(tr("{1} is already used by: {2}", v, tr(label(o)))); return page(); } keep(); page(); }, k === "mid" ? "Bigger step (0.10)" : "Biggest step (0.50)");
const row = (t, x) => h("div", { class: "nmkr" }, h("span", null, t), x);
function page() { const b = N.$("nmKeys"); if (!b) return; const act = document.activeElement, was = act && b.contains(act) && act.dataset.key; const keys = (l) => l.map(([id, t]) => row(t, h("button", { type: "button", class: "ghost", "data-key": id, "data-no-t": true, "aria-label": tr(t) + ": " + (get(id).map(show).join(" / ") || tr("not set")), onclick: () => ask(id) }, get(id).map(show).join(" / ") || tr("not set"))));
  b.replaceChildren(h("p", { class: "hint" }, "Click a key to change it. Ctrl + mouse wheel always zooms too, and dragging with the middle mouse button moves the story tree and the picture in Screens around."),
    h("h4", null, "Everywhere"), h("div", { class: "nmkg" }, keys(ALL[0][1])),
    h("h4", null, "Story tree and the picture in Screens"), h("div", { class: "nmkg" }, row("Zoom", N.select("key-wheel", pick("wheel"), [["Shift", "Shift + mouse wheel"], ["Ctrl", "Ctrl + mouse wheel"], ["Alt", "Alt + mouse wheel"], ["none", "Mouse wheel alone"]], (v) => { own.wheel = v; keep(); page(); if (N.root) N.draw(); }, "Zoom"))),
    h("h4", null, "Screens"), h("div", { class: "nmkg" }, keys(ALL[1][1]), row("Bigger step (0.10)", mods("mid", "big")), row("Biggest step (0.50)", mods("big", "mid")), row("Drag a part freely, without catching", N.select("key-free", pick("free"), ["Alt", "Ctrl", "Shift"].map((m) => [m, m]), (v) => { own.free = v; keep(); page(); if (N.root) N.draw(); }, "Drag a part freely, without catching"))),
    h("h4", null, "Code"), h("div", { class: "nmkg" }, keys(ALL[2][1])),
    h("div", { class: "nmr" }, btn("All keys back to default", () => { own = {}; keep(); page(); paint(); N.say("All keys are back to default"); }, null, { disabled: !Object.keys(own).length }))); if (was) { const q = b.querySelector(`[data-key="${was}"]`); if (q) q.focus(); } }
const paint = () => { const t = { nmUndo: "undo", nmRedo: "redo", nmRun: "run" }; for (const i in t) { const e = N.$(i); if (e) e.title = N.keys.text(t[i]); } if (N.root && document.getElementById("nmV").childElementCount) N.draw(); };
N.keys = { is, dir, free: (e) => !!({ Shift: e.shiftKey, Ctrl: e.ctrlKey || e.metaKey, Alt: e.altKey })[pick("free")], code: ALL[2][1].map((a) => a[0]), step, page, text: (id) => get(id).map(show).join(" / "), mod: (k) => tr(pick(k)),
  /* the wheel over the tree, or the picture in Screens: does it zoom? */
  zooms: (e) => e.ctrlKey || (pick("wheel") === "none" ? !e.shiftKey && !e.altKey : pick("wheel") === "Shift" ? e.shiftKey : pick("wheel") === "Alt" && e.altKey), wheel: () => ({ Shift: "Shift + mouse wheel", Ctrl: "Ctrl + mouse wheel", Alt: "Alt + mouse wheel", none: "Mouse wheel alone" })[pick("wheel")] || "Shift + mouse wheel" };
page(); paint();
})();
