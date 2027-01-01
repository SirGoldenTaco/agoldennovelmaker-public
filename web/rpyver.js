/* aGoldenNovelMaker: what a Ren'Py version can and can't do. Two sources: the user's own Ren'Py folder (its list of
   statements is read from its files, so it is always right), and Ren'Py's changelog (rpydata.js + the table below). */
(function (root) {
"use strict";
const R = root.RPY || require("./rpy.js"), D = root.RPYDATA || require("./rpydata.js"), V = {};
V.cmp = (a, b) => { const x = String(a).split(/[.\s+]/).map(Number), y = String(b).split(".").map(Number); for (let i = 0; i < Math.max(x.length, y.length, 3); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0 ? -1 : 1; } return 0; };
/* since is "7.x/8.x": Ren'Py 7 and 8 got most things at the same time under two numbers; "-" = not in that line */
V.has = function (ver, since) { if (!ver || !since) return true; const [s7, s8] = since.split("/"); if (+String(ver).split(".")[0] >= 8) return s8 && s8 !== "-" ? V.cmp(ver, s8) >= 0 : s7 !== "-"; return s7 !== "-" && V.cmp(ver, s7) >= 0; };
V.said = (since, ver) => { const [a, b] = since.split("/"); if (a === "-") return b; if (!b || b === "-") return a; return ver ? (+String(ver).split(".")[0] >= 8 ? b : a) : a + " and " + b; };
/* statements of the story script, and what came later: [name, since] */
V.STM = { "default": "6.99.4/-", "init offset": "6.99.10/-", "camera": "7.4.6/-", "show layer": "6.0/-", "rpy": "7.1/-", "testcase": "6.99.13/-", "testsuite": "-/8.5.0", "layeredimage": "7.0/-", "screen": "6.11/-", "transform": "6.10/-", "translate": "6.15/-", "style": "6.15/-", "nvl": "6.0/-", "window": "6.0/-" };
V.SL = { showif: "6.18.3/-", transclude: "6.99.4/-", vpgrid: "6.99.10/-", mousearea: "6.12/-", nearrect: "7.5/8.0", dismiss: "7.5/8.0", areapicker: "7.6/8.1", "break": "7.6/8.1", "continue": "7.6/8.1", hotbar: "6.11/-" };
V.ATL = { inherit: "-/8.7.0" };
/* things to look for inside a line: [what, since, which statements, test, words] */
const X = [
  ["temp", "7.2.0/-", (n) => n.type === "say" && n.temp, "a look for one line only (@)"],
  ["id", "7.4.1/-", (n) => n.type === "say" && n.id, "id on a line of dialogue"],
  ["menuargs", "7.2.0/-", (n) => (n.type === "menu" && n.args) || (n.type === "item" && n.args), "settings in ( ) on a menu or a choice"],
  ["volume", "7.4.0/-", (n) => n.type === "audio" && /(^|\s)volume\s/.test(n.tail || ""), "volume on play and queue"],
  ["op", "7.4.0/-", (n) => n.type === "define" && n.op && n.op !== "=", "define with += or |="],
  ["local", "6.99.11/-", (n) => (n.type === "label" && n.local), "local labels (.name)"],
  ["wauto", "7.8.0/8.3.0", (n) => n.type === "window" && /^auto\s+(True|False)/.test(n.tail), "window auto True or False"],
  ["wauto2", "7.2.0/-", (n) => n.type === "window" && /^auto\s+(show|hide)/.test(n.tail), "window auto show or hide"],
  ["shader", "7.8.0/8.3.0", (n) => /\{shader[=}]/.test(n.what || ""), "text shaders ({shader})"],
  ["interp", "7.7.0/8.2.0", (n) => typeof n.what === "string" && /(^|[^[])\[[A-Za-z_][\w.]*\s*([-+*/%<>]|==|\()[^\][]*\]/.test(n.what), "a calculation inside [ ] in a text"],
];
/* the statements of a Ren'Py folder. src: { parser, slparser, sldisplayables } = the text of renpy/parser.py, renpy/sl2/slparser.py, renpy/sl2/sldisplayables.py */
V.fromSdk = function (src) {
  const o = { stm: null, sl: null }, g = (t, re) => { const s = new Set(); let m; while ((m = re.exec(t || ""))) s.add(m[1]); return s; };
  const a = g(src.parser, /^\s*@statement\(\s*["']([^"']*)["']/gm); a.delete(""); if (a.size > 10) { o.stm = new Set([...a].map((x) => x.split(" ")[0])); o.full = a; }
  const b = g(src.slparser, /^(?:\w+\s*=\s*|\w+\.add\()?\w*Parser\(\s*["']([a-z$_]+)["']/gm), c = g(src.sldisplayables, /^(?:\w+\s*=\s*)?DisplayableParser\(\s*["'](\w+)["']/gm); if (b.size > 4 && c.size > 10) o.sl = new Set([...b, ...c, "break", "continue"].filter((x) => !/^(break|continue)$/.test(x) || b.has(x)));
  return o;
};
V.verOf = function (t) { /* the version out of renpy/__init__.py, vc_version.py or script_version.txt */ if (!t) return null; let m = /version_tuple\s*=\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(t) || /^\s*version\s*=\s*u?["'](?:Ren'Py\s*)?(\d+)\.(\d+)\.(\d+)/m.exec(t) || /\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(t) || /(\d+)\.(\d+)\.(\d+)/.exec(t); return m ? m.slice(1, 4).join(".") : null; };
const NOSTR = (s) => s.replace(/("""|''')[\s\S]*?\1|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, (m) => '""');
/* every problem of a file, in plain words. o: { ver, sdk (from fromSdk), own: words the project's own statements begin with, defs: names the project makes itself } */
V.check = function (doc, o) {
  o = o || {}; const out = [], ver = o.ver, add = (line, msg, kind, more) => out.push(Object.assign({ line, msg, kind: kind || "error" }, more)); const own = o.own || new Set(), defs = o.defs || new Set(), nm = "Ren'Py " + ver;
  for (const e of doc.errors) { if (e.code === "unknown" && (own.has(e.word) || own.has(e.two))) continue; if (e.code === "unknown") add(e.line, e.word && /^\w+$/.test(e.word) ? "Ren'Py doesn't know this line: “" + e.word + "” isn't a statement, and there is no text in quotes" : e.msg); else add(e.line, e.msg); }
  const late = (line, what, since) => add(line, nm + " can't do this yet: " + what + " came in " + V.said(since, ver), "version");
  R.walk(doc.nodes, (n) => {
    const L = n.L; if (!L) return; const w = n.type === "ui" ? null : n.word;
    if (w && n.type !== "other" && n.type !== "say" && o.sdk && o.sdk.stm && /^[a-z]+$/.test(w) && !o.sdk.stm.has(w) && !/^(elif|else|play|queue|stop|voice|pause|nvl|window|layeredimage|item)$/.test(w) && !own.has(w)) add(L.line, "This Ren'Py" + (ver ? " (" + ver + ")" : "") + " has no " + w, "version");
    else if (w && V.STM[w] && !V.has(ver, V.STM[w])) late(L.line, w, V.STM[w]);
    if (w === "init" && n.type === "initoffset" && !V.has(ver, V.STM["init offset"])) late(L.line, "init offset", V.STM["init offset"]);
    const k = n.type === "ui" ? n.kind : /^(showif|transclude|break|continue)$/.test(n.type) ? n.type : null; if (k && V.SL[k]) { if (o.sdk && o.sdk.sl ? !o.sdk.sl.has(k) : !V.has(ver, V.SL[k])) late(L.line, k + " in a screen", V.SL[k]); } if (k === "mousearea" && (n.block || []).some((x) => /^(ui|use|own|if|for|showif)$/.test(x.type))) add(L.line, "A mousearea can't hold other parts. Put them after it.");
    if (n.type === "atl" && V.ATL[n.k] && !V.has(ver, V.ATL[n.k])) late(L.line, n.k, V.ATL[n.k]);
    for (const [, s, t, words] of X) if (t(n) && !V.has(ver, s)) late(L.line, words, s);
    if (n.type === "atl" || n.type === "ui") for (const p of n.props || []) { const s = (n.type === "atl" && D.t[p.name]) || D.t[p.name] || D.p[p.name]; if (s && !V.has(ver, s)) late((p.L || L).line, p.name, s); }
  });
  if (ver) { const seven = +ver.split(".")[0] < 8; for (const L of doc.list) { const t = NOSTR(L.text); if (seven && /(^|[^\w])[rR]?[fF]["']/.test(t)) add(L.line, nm + " uses Python 2.7, which has no f\"…\" texts (Ren'Py 8 has). Use \"{}\".format(…)", "version"); if (seven && /^nonlocal\s/.test(t)) add(L.line, nm + " uses Python 2.7, which has no nonlocal", "version"); const seen = new Set(), re = /[A-Za-z_][\w]*(?:\.[A-Za-z_]\w*)*/g; let m; while ((m = re.exec(t))) { const x = m[0]; if (seen.has(x) || t[m.index - 1] === ".") continue; seen.add(x); const s = D.v.hasOwnProperty(x) ? D.v[x] : D.f.hasOwnProperty(x) && (x.includes(".") || /^\s*\(/.test(t.slice(m.index + x.length))) ? D.f[x] : null; if (s && !defs.has(x) && !V.has(ver, s)) late(L.line, x, s); } } }
  const s = new Set(); return out.filter((e) => { const k = e.line + e.msg; if (s.has(k)) return false; s.add(k); return true; }).sort((a, b) => a.line - b.line);
};
/* words the project's own Python adds as statements, and names it makes */
V.own = function (docs) { const own = new Set(), defs = new Set(); for (const d of docs) for (const L of d.list) { let m; const re = /register_(?:sl_)?statement\(\s*(?:name\s*=\s*)?["']([^"']+)["']/g; while ((m = re.exec(L.text))) { own.add(m[1]); own.add(m[1].split(" ")[0]); } if ((m = /^(?:class|def)\s+(\w+)/.exec(L.text))) defs.add(m[1]); if ((m = /^(?:define|default)\s+([\w.]+)/.exec(L.text)) && !/^(config|renpy|build|gui|preferences|persistent)\./.test(m[1])) defs.add(m[1]); if ((m = /^(\w+)\s*=/.exec(L.text))) defs.add(m[1]); } return { own, defs }; };
/* 1.0.0 becomes 1.0.1; the letter says which kind of build it is */
V.LABEL = { "": "", beta: "b", alpha: "a", demo: "d" };
V.bump = function (v, label, step) { const m = /^(\d+(?:\.\d+)*)\s*(b|a|d|beta|alpha|demo|)$/.exec(String(v).trim()); if (!m) return null; const p = m[1].split(".").map(Number); while (p.length < 3) p.push(0); if (step !== 0) p[2]++; const l = label === undefined ? m[2] : V.LABEL[label] !== undefined ? V.LABEL[label] : label; return p.join(".") + l; };
root.RPYV = V; if (typeof module !== "undefined") module.exports = V;
})(typeof window !== "undefined" ? window : globalThis);
