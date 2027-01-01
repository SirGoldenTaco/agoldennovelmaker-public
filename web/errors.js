/* aGoldenNovelMaker: Ren'Py's own error reports (traceback.txt and errors.txt beside the game folder): what went wrong in
   plain words, the lines it points to, and the assistant asked with one press (asked for by LicoriceRecoil, 01-01). */
(function (root) {
"use strict";
const E = {};
/* the place in the project a path of the report means: "game/x.rpy", or a whole path of the PC that leads there */
const relOf = (p) => { p = p.replace(/\\/g, "/"); const m = /(?:^|\/)(game\/.+)$/i.exec(p); return /(^|\/)renpy\/(common|[\w/]+\.py)/i.test(p) && !/^game\//i.test(p) ? "" : m ? m[1].replace(/\.rpyc$/i, ".rpy") : ""; };
/* a report -> { kind, error, places: [{ rel, line, code, say }], ver } */
E.read = (name, text) => { const all = String(text || "").replace(/^\uFEFF/, "").replace(/\r/g, ""), cut = all.search(/^-- Full Traceback|^Full traceback:/mi), L = (cut > 0 ? all.slice(0, cut) : all).split("\n"), kind = /^errors/i.test(name) ? "read" : "run", places = [], errs = []; let doing = "";
  for (let i = 0; i < L.length; i++) { const m = /^\s*File "([^"]+)", line (\d+)(?:, in (.*)|:\s*(.*))?$/.exec(L[i]); if (m) { const next = L[i + 1] || "", code = /^\s*(File "|\^)/.test(next) ? "" : next.trim(), rel = relOf(m[1]); if (rel) places.push({ rel, line: +m[2], code, say: (m[4] || "").trim() }); if (code) i++; continue; } const w = /^While (.+):$/.exec(L[i].trim()); if (w) doing = w[1]; const x = /^([A-Za-z_][\w.]*)(?::\s?(.*))?$/.exec(L[i]); if (x && /(Error|Exception|Interrupt|Exit|Warning|Iteration)$/.test(x[1])) { const more = []; while (L[i + 1] && /\S/.test(L[i + 1])) more.push(L[++i].trim()); errs.push([x[1].split(".").pop(), [x[2] || "", ...more].join(" ").trim()]); } }
  const e = errs[errs.length - 1], seen = new Set(), one = places.filter((p) => { const k = p.rel + ":" + p.line; return seen.has(k) ? false : seen.add(k); }), v = /Ren'Py (?:Version: Ren'Py )?(\d+(?:\.\d+)+)/.exec(all);
  return { kind, type: e ? e[0] : "", error: e ? (e[1] ? (e[0] === "Exception" ? "" : e[0] + ": ") + e[1] : e[0]) : kind === "read" && one[0] ? one[0].say : "", doing, places: kind === "read" ? one : one.reverse(), ver: v ? v[1] : "" }; };
/* the word of a list that is nearly the one that wasn't found */
E.near = (w, list) => { const a = String(w).toLowerCase(); let best = "", d0 = Math.max(1, Math.floor(a.length / 3)) + 1; for (const x of new Set(list)) { const b = String(x).toLowerCase(); if (x === w || Math.abs(a.length - b.length) >= d0) continue; let r = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(q[j - 1] + 1, r[j] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); r = q; } if (r[b.length] < d0) { d0 = r[b.length]; best = x; } } return best; };
/* what the usual ones mean: [what it says, the words (with {1}), which list its name could be in] */
const KNOWN = [
  [/name '([^']+)' is not defined/, "“{1}” has no value when this line runs. Check how it is spelled, or give it one first with default or define.", "vals"],
  [/could not find label '([^']+)'/i, "There is no label “{1}” to jump to or call.", "labels"],
  [/Screen ([\w.]+) is not known|screen '?([\w.]+)'? (?:is not known|does not exist)/i, "There is no screen “{1}”.", "screens"],
  [/Couldn't find file ['"]([^'"]+)['"]|No such file or directory: ['"]([^'"]+)['"]/i, "The file “{1}” isn't in the game folder. Capitals count on phones, Mac and Linux.", "files"],
  [/Image ['"]?(.+?)['"]? not found/i, "There is no picture called “{1}”.", "pics"],
  [/'(\w+)' object has no attribute '([^']+)'/, "A value of the kind “{1}” doesn't have “{2}”. It may be empty (None) here, or another kind than you think."],
  [/object is not callable/, "Something is used like a function with ( ) that isn't one: often a value with the same name as a function."],
  [/unsupported operand type|must be str, not|can only concatenate/, "Two kinds of values are mixed, like a number and a text. str( ) makes text of a number, int( ) makes a number of text."],
  [/missing \d+ required|takes (?:at most |from )?\d+.*(?:argument|positional)|unexpected keyword argument '([^']+)'/, "A function, screen or transform gets too few, too many or unknown values in its ( )."],
  [/^KeyError: (.+)$/, "The list of names (a dictionary) has nothing under {1}."],
  [/list index out of range/, "The list is shorter than the place that is asked for. The first place is 0."],
  [/division by zero/, "Something is divided by 0 here."],
  [/infinite loop|maximum recursion/i, "It goes round without an end: a while that never stops, or something that calls itself."],
  [/is not terminated with a newline|unterminated|EOL while scanning|is not closed|was never closed/i, "A quote or a bracket is opened and never closed, here or a few lines above."],
  [/expected ':' not found|expected ':'/i, "A colon ( : ) is missing at the end of this line."],
  [/expects a non-empty block|expected an indented block/i, "The lines that belong to this one have to follow it, moved in by 4 spaces."],
  [/indentation mismatch|unindent does not match|unexpected indent|inconsistent use of tabs/i, "This line isn't moved in as far as the ones around it. Use 4 spaces for each step, never a tab."],
  [/Tab characters are not allowed/i, "There is a tab in this line. Ren'Py wants spaces."],
  [/expected statement/i, "Ren'Py doesn't know how this line begins. Often a typing mistake in its first word, or a missing quote."],
  [/end of line expected/i, "There is something at the end of this line that doesn't belong there: often a quote or a comma."],
  [/(?:label|screen|image|transform) (\S+) is defined twice|is defined twice/i, "The same name is used in two places. Rename one, or take it out."],
  [/GLSL|shader|could not compile/i, "The graphics card couldn't use a shader. Its line numbers count inside the shader's own text."],
  [/invalid syntax/, "Python can't read this line. Often a missing bracket, quote or colon, here or just above."],
  [/^MemoryError|out of memory/i, "The PC ran out of memory: very big pictures or videos, or too many at once."]];
E.why = (text, lists) => { for (const [r, say, list] of KNOWN) { const m = r.exec(text); if (!m) continue; const a = m.slice(1).filter((x) => x !== undefined), all = list && lists ? lists[list] || [] : []; return { say, a, near: list && a[0] ? E.near(a[0], all) : "" }; } return null; };
/* without the names of folders on this PC: the assistant may be a service on the internet */
E.clean = (t) => String(t).replace(/(?:[A-Za-z]:[\\/]|\/)(?:[^"<>|\r\n:]*[\\/])?(?=(?:renpy|game|lib)[\\/])/g, "").replace(/[A-Za-z]:[\\/]Users[\\/][^\\/"\r\n]+/gi, "(a folder of this PC)").replace(/\/(?:home|Users)\/[^/"\s]+/g, "(a folder of this PC)");
if (typeof module !== "undefined" && module.exports) { module.exports = E; return; }

const N = root.N, h = N.h, btn = N.btn, tr = (s, ...a) => root.tl ? root.tl(s, ...a) : s.replace(/\{(\d)\}/g, (_, i) => a[i - 1]);
N.E = E; N.reps = [];
const gone = new Set(), key = (r) => N.root + "|" + r.name + "|" + r.mt, when = (ms) => new Date(ms).toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" });
/* the line a place means now: lines may have moved since the report */
const lineNow = (p) => { const s = N.src[p.rel]; if (!s) return 0; const L = s.text.split(/\r?\n/), at = Math.min(p.line, L.length); if (!p.code || (L[at - 1] || "").trim() === p.code) return at; for (let d = 1; d < L.length; d++) for (const i of [at - 1 - d, at - 1 + d]) if (L[i] !== undefined && L[i].trim() === p.code) return i + 1; return -at; };
/* of now: none of the scripts it names was changed since */
const fresh = (r) => !gone.has(key(r)) && !r.rep.places.some((p) => N.src[p.rel] && (N.src[p.rel].dirty || N.src[p.rel].mt > r.mt));
N.repNow = () => N.reps.find(fresh) || null;
N.repLoad = async (told) => { if (!N.root || root.NMSAMPLE) { N.reps = []; return; } const was = N.reps.map(key).join(), at = N.root; let l = []; try { l = await N.call("reports") || []; } catch (e) {} if (at !== N.root) return; N.reps = l.map((r) => Object.assign(r, { rep: E.read(r.name, r.text) })).sort((a, b) => b.mt - a.mt); if (N.reps.map(key).join() !== was) { N.status(); if (told && N.repNow()) N.say("Ren'Py wrote an error report: it is in the line at the bottom.", 1); } };
const lists = () => { const S = N.story; return { vals: [...Object.keys(S.vals), ...Object.keys(S.chars), ...Object.keys(S.trans)], labels: Object.keys(S.labels), screens: Object.keys(S.screens), pics: [...S.names], files: N.files.map((f) => f.rel.replace(/^game\//, "")) }; };
const around = (p) => { const s = N.src[p.rel], n = Math.abs(lineNow(p)); if (!s || !n) return ""; const L = s.text.split(/\r?\n/), a = Math.max(0, n - 31), b = Math.min(L.length, n + 30); return p.rel + ", lines " + (a + 1) + " to " + b + " (the report means line " + n + "):\n```\n" + L.slice(a, b).join("\n") + "\n```"; };
N.repAsk = (r) => { const p = r.rep.places.filter((x) => N.src[x.rel]).slice(0, 4); N.askAi(r.rep.kind === "read" ? "Ren'Py can't read my scripts. What is wrong, and how do I fix it?" : "My novel stopped with an error. What is wrong, and how do I fix it?", "Ren'Py's error report (" + r.name + "):\n```\n" + E.clean(r.text).slice(0, 14000) + "\n```\n\n" + p.map(around).filter(Boolean).join("\n\n")); };
/* the window with the reports */
N.reports = async (name) => { await N.repLoad(); if (!N.reps.length) return N.say("Ren'Py has written no error report for this novel."); let cur = N.reps.find((r) => r.name === name) || N.repNow() || N.reps[0]; const body = h("div", { class: "nmrep" }), ai = typeof AGC !== "undefined" && !document.documentElement.classList.contains("ag-ai-off"), o = N.box("Ren'Py's error reports", body, [btn("Close", () => o.end()), btn("Show the file", () => N.go(() => N.call("reportShow", { name: cur.name }))), btn(ai ? "Ask the assistant" : "Pick who answers", () => { o.end(); if (ai) N.repAsk(cur); else N.show("set"); }, "gold")], 1);
  const draw = () => { const r = cur.rep, why = E.why(r.error + (r.places[0] && r.kind === "read" ? " " + r.places[0].say : ""), lists()), old = !fresh(cur) && !gone.has(key(cur)), place = (p) => { const n = lineNow(p), w = r.kind === "read" ? E.why(p.say, lists()) : null; return h("button", { type: "button", class: "nmplc", disabled: !n, onclick: () => { o.end(); N.open(p.rel, Math.abs(n), "code"); } }, h("span", null, h("b", { "data-no-t": true }, N.short(p.rel)), " ", tr("line {1}", Math.abs(n) || p.line), n < 0 ? h("small", null, " " + tr("this line has changed since")) : null), r.kind === "read" && p.say ? h("span", { "data-no-t": true }, p.say) : null, p.code ? h("code", { "data-no-t": true }, p.code) : null, w && r.places.length > 1 ? h("small", null, tr(w.say, ...w.a)) : null); };
    body.replaceChildren(...[N.reps.length > 1 ? N.seg(N.reps.map((x) => [x.name, x.rep.kind === "read" ? "Reading the scripts" : "While it ran"]), cur.name, (k) => { cur = N.reps.find((x) => x.name === k); draw(); }, "Which report") : null,
      h("p", { class: "dim" }, tr(r.kind === "read" ? "Ren'Py couldn't read the scripts, {1}" : "Ren'Py stopped while the novel ran, {1}", when(cur.mt)), old ? h("span", null, " · " + tr("the script was changed after that, so this may be solved")) : null),
      r.error && !(r.kind === "read" && r.places.length > 1) ? h("div", { class: "nmerr" }, h("p", { "data-no-t": true }, r.error)) : null,
      why && !(r.kind === "read" && r.places.length > 1) ? h("p", null, tr(why.say, ...why.a), why.near ? [" ", tr("Did you mean “{1}”?", why.near)] : null) : null,
      r.places.length ? [h("h4", null, r.kind === "read" ? (r.places.length === 1 ? "The place" : tr("{1} places", r.places.length)) : r.places.length > 1 ? "Where, the last one first" : "Where"), h("div", { class: "nmpl big" }, r.places.slice(0, 60).map(place))] : h("p", { class: "hint" }, "It names no line of your scripts."),
      h("details", null, h("summary", null, "The whole report"), h("pre", { class: "nmpre", "data-no-t": true }, cur.text.slice(0, 200000)))].flat().filter(Boolean)); };
  o.form.onsubmit = (e) => e.preventDefault(); draw(); };
/* solved or not wanted: out of the bottom line until Ren'Py writes a new one */
N.repGone = (r) => { gone.add(key(r)); N.status(); };
N.repMenu = (at) => { const r = N.repNow(); if (!r) return N.reports(); N.menu(at, [h("p", { "data-no-t": true }, (r.rep.error || r.name).slice(0, 160)), ...r.rep.places.filter((p) => N.src[p.rel]).slice(0, 1).map((p) => [tr("Go to line {1}", Math.abs(lineNow(p))), () => N.open(p.rel, Math.abs(lineNow(p)), "code"), { note: N.short(p.rel) }]), ["See the report", () => N.reports(r.name)], ["Ask the assistant", () => (typeof AGC !== "undefined" && AGC.on() ? N.repAsk(r) : N.show("set"))], ["Take it off this line", () => N.repGone(r), { note: "Until Ren'Py writes a new one" }]]); };
})(typeof window !== "undefined" ? window : globalThis);
