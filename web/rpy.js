/* aGoldenNovelMaker: reads a Ren'Py script and changes it without touching anything else.
   The text of the file is the one truth. read() gives a tree of statements, each with the exact places of its
   parts in the text; every edit is "put this between these two places", so a line nobody changed stays as it was,
   comments, spacing and line ends included. Works in the page and in node (for the tests). */
(function (root) {
"use strict";
const R = {};
const NAME = "[a-zA-Z_\\u00a0-\\ufffd][0-9a-zA-Z_\\u00a0-\\ufffd]*", IMGW = "-?[0-9a-zA-Z_\\u00a0-\\ufffd][-0-9a-zA-Z_\\u00a0-\\ufffd]*";
const KEYW = new Set(["as", "if", "in", "return", "with", "while"]), IMGK = new Set(["behind", "at", "onlayer", "with", "zorder", "transform", "as", "if", "in", "return", "while"]);
const PYW = new Set(["or", "and", "not", "in", "is"]);

/* ---------- the text into logical lines, then a tree by indent ---------- */
R.lines = function (text) {
  const out = [], errors = [], n = text.length; let i = text.charCodeAt(0) === 0xfeff ? 1 : 0, ln = 1; /* lines count from 1, as in every editor and in Ren'Py's own messages */
  while (i < n) {
    const ls = i; let ind = 0; while (text[i] === " ") { i++; ind++; }
    if (text[i] === "\t") { errors.push({ line: ln, code: "tab", msg: "Ren'Py needs spaces here, not a tab" }); while (text[i] === "\t" || text[i] === " ") { i++; ind++; } }
    if (i >= n) break;
    if (text[i] === "\r") i++;
    if (text[i] === "\n") { i++; ln++; continue; }
    if (text[i] === "#") { while (i < n && text[i] !== "\n") i++; i++; ln++; continue; }
    /* one logical line */
    const L = { line: ln, end: ln, ls, a: i, b: i, indent: ind, text: "", map: null, cm: null }; let depth = 0, buf = "", map = null, open = [];
    const put = (c, at) => { if (map) map.push(at); buf += c; };
    const cut = () => { if (!map) { map = []; for (let k = 0; k < buf.length; k++) map.push(L.a + k); } };
    for (; ;) {
      if (i >= n) { if (depth) errors.push({ line: open[open.length - 1] || L.line, code: "bracket", msg: "A bracket is opened here and never closed" }); break; }
      const c = text[i];
      if (c === "\n" || (c === "\r" && text[i + 1] === "\n")) {
        const w = c === "\r" ? 2 : 1;
        if (depth) { if (w === 2) cut(); put("\n", i); i += w; ln++; continue; }
        i += w; ln++; break;
      }
      if (c === "#") { cut(); if (L.cm === null) L.cm = i; while (i < n && text[i] !== "\n") i++; if (!depth) { L.cmEnd = i; } continue; }
      if (c === "\\" && /^\\\r?\n/.test(text.substr(i, 3))) { cut(); i += text[i + 1] === "\r" ? 3 : 2; ln++; put(" ", i); continue; }
      if (c === '"' || c === "'" || c === "`") {
        const t3 = text.substr(i, 3) === c + c + c, q = t3 ? c + c + c : c, sl = ln; let j = i + q.length, ok = false;
        while (j < n) { if (text[j] === "\\") { if (text[j + 1] === "\n") ln++; j += 2; continue; } if (text.startsWith(q, j)) { ok = true; j += q.length; break; } if (text[j] === "\n") ln++; j++; }
        if (!ok) { errors.push({ line: sl, code: "string", msg: "This text has no closing " + c }); j = n; }
        for (; i < j; i++) put(text[i], i); L.last = i; continue;
      }
      if ("([{".includes(c)) { depth++; open.push(ln); } else if (")]}".includes(c)) { if (depth) { depth--; open.pop(); } else errors.push({ line: ln, code: "bracket", msg: "This closing bracket has no opening one" }); }
      put(c, i); i++; if (c !== " ") L.last = i;
    }
    L.end = Math.max(L.line, ln - (text[i - 1] === "\n" ? 1 : 0)); L.text = buf.replace(/\s+$/, ""); L.b = L.last || L.a + L.text.length; L.map = map; L.le = text[i - 1] === "\n" ? i : n;
    if (L.text) out.push(L);
  }
  return { list: out, errors };
};
const at = (L, k) => k >= L.text.length ? L.b : (L.map ? L.map[k] : L.a + k);
R.tree = function (list, errors) {
  const top = [], st = [{ indent: -1, block: top }];
  for (const L of list) {
    L.block = [];
    while (st.length > 1 && L.indent <= st[st.length - 1].indent) st.pop();
    const p = st[st.length - 1], sib = p.block[0];
    if (sib && sib.indent !== L.indent) errors.push({ line: L.line, code: "indent", msg: "This line is indented differently from the ones beside it" });
    L.up = p.text === undefined ? null : p; p.block.push(L); st.push(L);
  }
  const last = (L) => { L.lastLine = L.end; L.le2 = L.le; for (const c of L.block) { last(c); L.lastLine = c.lastLine; L.le2 = c.le2; } }; top.forEach(last);
  return top;
};

/* ---------- reading inside one line ---------- */
class Lex {
  constructor(L) { this.L = L; this.s = L.text; this.p = 0; }
  ws() { while (/\s/.test(this.s[this.p] || "")) this.p++; return this; }
  eol() { this.ws(); return this.p >= this.s.length; }
  at() { return at(this.L, this.p); }
  m(re) { this.ws(); const r = new RegExp("(?:" + (re.source || re) + ")", "y"); r.lastIndex = this.p; const x = r.exec(this.s); if (!x) return null; this.p = r.lastIndex; return x[0]; }
  kw(w) { return this.m(w + "(?![0-9a-zA-Z_\\u00a0-\\ufffd])"); }
  name() { const q = this.p, w = this.m(NAME); if (w === null) return null; if (KEYW.has(w)) { this.p = q; return null; } return w; }
  dotted() { const q = this.p; let w = this.m("\\.?" + NAME); if (w === null || KEYW.has(w)) { this.p = q; return null; } while (this.s[this.p] === "." ) { const z = this.p; this.p++; const y = new RegExp(NAME, "y"); y.lastIndex = this.p; const x = y.exec(this.s); if (!x) { this.p = z; break; } this.p = y.lastIndex; w += "." + x[0]; } return w; }
  imgw() { const q = this.p, w = this.m(IMGW); if (w === null) return null; if (IMGK.has(w)) { this.p = q; return null; } return w; }
  str() { this.ws(); const q = this.p; const r = /(?:[urURfF]{0,2})("""|'''|```|"|'|`)/y; r.lastIndex = this.p; const x = r.exec(this.s); if (!x) return null; let j = r.lastIndex; const d = x[1];
    while (j < this.s.length) { if (this.s[j] === "\\") { j += 2; continue; } if (this.s.startsWith(d, j)) { this.p = j + d.length; return this.s.slice(q, this.p); } j++; } this.p = q; return null; }
  paren() { this.ws(); const o = this.s[this.p]; if (!"([{".includes(o || "x")) return null; const q = this.p; let d = 0;
    while (this.p < this.s.length) { const c = this.s[this.p]; if (c === '"' || c === "'" || c === "`") { if (this.str() === null) this.p++; continue; } if ("([{".includes(c)) d++; if (")]}".includes(c)) { d--; if (!d) { this.p++; return this.s.slice(q, this.p); } } this.p++; } this.p = q; return null; }
  /* Ren'Py's "simple expression": one value, with .name, (…) and […] after it, joined by operators unless ops is false */
  expr(ops, img) { this.ws(); const q = this.p; let good = this.p;
    for (; ;) {
      while (this.m("not(?!\\w)|[-+~]") !== null); this.ws();
      const c = this.s[this.p];
      if (this.str() !== null); else if (c && "([{".includes(c)) { if (this.paren() === null) break; }
      else if (this.m("(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][-+]?\\d+)?(?!\\w)") !== null);
      else { const z = this.p, w = this.m(NAME); if (w === null || KEYW.has(w) || PYW.has(w) || (img && IMGK.has(w))) { this.p = z; break; } }
      good = this.p;
      for (; ;) { const z = this.p; this.ws(); const d = this.s[this.p]; if (d === "." ) { this.p++; if (this.m(NAME) === null) { this.p = z; break; } } else if (d === "(" || d === "[") { if (d === "(" && z !== this.p && ops === false) { this.p = z; break; } if (this.paren() === null) { this.p = z; break; } } else { this.p = z; break; } good = this.p; }
      if (ops === false) break;
      const z = this.p; if (this.m("\\*\\*|//|<<|>>|<=|>=|==|!=|[-+*/%&|^<>]|(?:or|and|in|is)(?!\\w)") === null) { this.p = z; break; }
    }
    if (good === q) { this.p = q; return null; } this.p = good; return this.s.slice(q, good); }
  rest() { this.ws(); const r = this.s.slice(this.p); this.p = this.s.length; return r; }
}
R.Lex = Lex;

/* ---------- strings ---------- */
R.unq = function (src) { /* the words Ren'Py sees in a say string */
  if (src == null) return ""; let m = /^([urURfF]{0,2})("""|'''|```|"|'|`)([\s\S]*)\2$/.exec(src); if (!m) return src;
  let s = m[3]; if (/r/i.test(m[1])) return s.replace(/[ \n]+/g, " ");
  s = s.replace(/[ \n]+/g, " ");
  return s.replace(/\\(u([0-9a-fA-F]{1,8})|[\s\S])/g, (x, c, u) => u ? String.fromCodePoint(parseInt(u, 16)) : c === "n" ? "\n" : c === "{" ? "{{" : c === "[" ? "[[" : c === "%" ? "%%" : c);
};
R.quote = (s, q) => { q = q || '"'; return q + String(s).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").split(q).join("\\" + q).replace(/(?<= ) /g, "\\ ") + q; };
R.paragraphs = (src) => { const m = /^r?("""|'''|```)([\s\S]*)\1$/.exec(src || ""); if (!m) return null; return m[2].split(/\n[ \t]*\n/).map((x) => R.unq('"""' + x.trim() + '"""')).filter(Boolean); };

/* ---------- statements ---------- */
const span = (x, a, b) => [at(x.L, a), at(x.L, b)];
/* like above, but the end is just after the last character (the next one may be far away, after a comment) */
const sp = (x, a) => { let b = x.p; while (b > a && /\s/.test(x.s[b - 1])) b--; let k = a; while (k < b && /\s/.test(x.s[k])) k++; return [at(x.L, k), b > k ? at(x.L, b - 1) + 1 : at(x.L, k)]; };
R.args = function (src) { /* "(a, b=1)" or "Name(a, b=1)" into its parts, with places inside src */
  const L = { text: src, a: 0, b: src.length, map: null }, x = new Lex(L); const nm = x.dotted(); x.ws(); if (x.s[x.p] !== "(") return null; const o = x.p; if (x.paren() === null) return null; const c = x.p - 1; x.p = o + 1;
  const list = []; while (x.p < c) { x.ws(); if (x.p >= c) break; const s = x.p; let e = s, eq = -1; while (x.p < c && x.s[x.p] !== ",") { const ch = x.s[x.p]; if (ch === '"' || ch === "'") { if (x.str() === null) x.p++; } else if ("([{".includes(ch)) { if (x.paren() === null) x.p++; } else { if (ch === "=" && eq < 0 && x.s[x.p + 1] !== "=" && !"=!<>".includes(x.s[x.p - 1])) eq = x.p; x.p++; } } e = x.p; while (e > s && /\s/.test(x.s[e - 1])) e--; if (e > s) { let v = eq < 0 ? s : eq + 1; while (/\s/.test(x.s[v] || "")) v++; list.push({ name: eq < 0 ? null : x.s.slice(s, eq).trim(), val: x.s.slice(v, e), s, v, e }); } x.p++; }
  return { fn: nm, open: o, close: c, list, tail: src.slice(c + 1) };
};
R.setArg = function (src, name, val) { /* a value of a named argument; null takes it out */
  const p = R.args(src); if (!p) return src; const i = p.list.findIndex((a) => a.name === name), a = p.list[i];
  if (a) { if (val != null) return src.slice(0, a.v) + val + src.slice(a.e); const s = i ? p.list[i - 1].e : a.s, e = i ? a.e : (p.list[1] ? p.list[1].s : a.e); return src.slice(0, s) + src.slice(e); }
  if (val == null) return src; const l = p.list[p.list.length - 1], w = l ? l.e : p.open + 1; return src.slice(0, w) + (l ? ", " : "") + name + "=" + val + src.slice(w);
};
function image(x, n) { /* the part after show, scene, hide */
  const s = x.p; if (x.kw("expression")) { n.expr = x.expr(true, true); n.name = n.expr ? [n.expr] : []; } else { n.name = []; let w; while ((w = x.imgw()) !== null) n.name.push(w); if (n.name.length) { const t = x.str(); if (t !== null) { n.text = t; if (n.name[0] === "text") n.name = ["text"]; } } }
  n.sp.name = sp(x, s); n.at = []; n.behind = [];
  for (; ;) {
    if (x.kw("onlayer")) n.layer = x.imgw(); else if (x.kw("at")) { const q = x.p; do { const e = x.expr(true, true); if (e === null) break; n.at.push(e); } while (x.m(",") !== null); n.sp.at = sp(x, q); }
    else if (x.kw("as")) n.as = x.name(); else if (x.kw("zorder")) n.zorder = x.expr(true, true); else if (x.kw("behind")) { do { const e = x.imgw(); if (!e) break; n.behind.push(e); } while (x.m(",") !== null); } else break;
  }
  if (x.kw("with")) { const q = x.p; n.with = x.expr(); n.sp.with = sp(x, q); }
  if (x.m(":") !== null) n.atl = 1;
  n.tag = n.as || (n.expr ? n.expr : n.name[0]);
}
const ats = (x) => { const o = []; do { const e = x.expr(true, true); if (e === null) break; o.push(e); } while (x.m(",") !== null); return o; };
function sayEnd(x, n) { for (; ;) { if (x.kw("nointeract")) n.nointeract = 1; else if (x.kw("with")) n.with = x.expr(); else if (x.kw("id")) n.id = x.dotted(); else { x.ws(); if (x.s[x.p] !== "(") break; const a = x.paren(); if (a === null) break; n.args = a; } } }
const attrs = (x) => { const a = []; for (; ;) { const q = x.p, w = x.imgw(); if (w === null) { x.p = q; break; } a.push(w); } return a; };
function say(L, inMenu) {
  const n = { type: "say", sp: {} }; let x = new Lex(L), s = x.p, w = x.str();
  if (w !== null && !inMenu) { n.who = null; n.q = w; n.sp.head = sp(x, s); n.sp.what = n.sp.head; sayEnd(x, n); if (x.eol()) return fin(n, w); }
  x = new Lex(L); n.attrs = null; n.with = n.args = n.id = undefined; const who = x.expr(false); if (who === null) return null; n.who = who; n.sp.who = sp(x, 0); const a = attrs(x); n.attrs = a.length ? a : null; if (x.m("@") !== null) n.temp = attrs(x);
  s = x.p; w = x.str(); if (w === null) return null; n.q = w; n.sp.what = sp(x, s); n.sp.head = [L.a, n.sp.what[1]]; sayEnd(x, n); if (!x.eol()) return null; return fin(n, w);
}
function fin(n, w) { const p = R.paragraphs(w); if (p) n.paras = p; n.what = p ? p.join("\n") : R.unq(w); return n; }
R.AUDIO = ["play", "queue", "stop", "voice"];
/* kinds of block: story lines, raw Python, a screen, a movement (ATL) or something kept as it is */
function one(L, ctx, doc) {
  const x = new Lex(L), n = { type: "other", sp: {} }; const w = (x.m(NAME) || x.m("\\$|\\S") || ""); n.word = w; let q;
  const block = (c) => { n.block = many(L.block, c, doc); };
  if (/^["'`]/.test(L.text)) { const y = say(L); if (y) return y; }
  switch (w) {
    case "$": n.type = "py1"; q = x.p; n.code = x.rest(); n.sp.code = sp(x, q); return n;
    case "label": { q = x.p; const nm = x.dotted(); if (!nm) break; n.type = "label"; n.name = nm; n.sp.name = sp(x, q); n.params = x.paren(); n.hide = !!x.kw("hide"); if (nm[0] === ".") { n.local = nm; n.name = (doc.lastLabel || "") + nm; } else if (!nm.includes(".")) doc.lastLabel = nm; doc.labels.push(n); if (x.m(":") === null) n.bad = "A label ends with :"; block("story"); return n; }
    case "menu": n.type = "menu"; q = x.p; n.name = x.dotted(); if (n.name) { n.sp.name = sp(x, q); n.asLabel = 1; doc.labels.push(n); } n.args = x.paren(); n.items = []; n.block = [];
      for (const C of L.block) { const y = new Lex(C); const c = { type: "item", sp: {}, L: C, up: n };
        if (y.kw("set")) { n.set = y.rest(); continue; } if (y.kw("with")) { n.with = y.rest(); continue; }
        const s0 = say(C, 1); if (s0) { const s1 = Object.assign(s0, { L: C, up: n, inMenu: 1 }); n.say = s1; n.block.push(s1); continue; }
        const s = y.p, t = y.str(); if (t === null) { doc.errors.push({ line: C.line, code: "menu", msg: "A menu holds choices: a text in quotes, then :" }); continue; }
        c.q = t; c.caption = R.unq(t); c.sp.caption = sp(y, s); c.args = y.paren(); if (y.kw("if")) { const e = y.p; c.cond = y.s.slice(y.p).replace(/:\s*$/, "").trim(); y.p = y.s.length; while (y.p > e && /[:\s]/.test(y.s[y.p - 1])) y.p--; c.sp.cond = sp(y, e); }
        if (/:\s*$/.test(C.text)) { c.block = many(C.block, "story", doc); c.block.forEach((b) => { b.up = c; }); n.items.push(c); n.block.push(c); } else { n.caption = c.caption; n.capNode = c; c.type = "caption"; c.what = c.caption; n.block.push(c); } }
      return n;
    case "jump": n.type = "jump"; q = x.p; if (x.kw("expression")) n.expr = x.rest(); else { n.target = x.dotted(); if (n.target && n.target[0] === ".") n.target = (doc.lastLabel || "") + n.target; } if (!n.target && !n.expr) n.bad = "The name of a label has to come after this"; n.sp.target = sp(x, q); return n;
    case "call": if (/^call\s+screen(?!\w)/.test(L.text)) { x.kw("screen"); n.type = "callscreen"; n.name = x.dotted(); n.args = x.paren(); n.tail = x.rest(); return n; } n.type = "call"; q = x.p; if (x.kw("expression")) { n.expr = x.expr(); if (x.kw("pass")) n.args = x.paren(); } else { n.target = x.dotted(); if (n.target && n.target[0] === ".") n.target = (doc.lastLabel || "") + n.target; } if (!n.target && !n.expr) n.bad = "The name of a label has to come after this"; n.sp.target = sp(x, q); if (!n.args) n.args = x.paren(); if (x.kw("from")) n.from = x.dotted(); return n;
    case "return": n.type = "return"; n.expr = x.rest(); return n;
    case "pass": if (!x.eol()) break; n.type = "pass"; return n;
    case "scene": case "show": case "hide":
      if (w !== "scene" && x.kw("screen")) { n.type = w + "screen"; n.name = x.dotted(); n.args = x.paren(); n.tail = x.rest(); return n; }
      n.type = w; if (w === "show" && x.kw("layer")) { n.type = "showlayer"; n.name = [x.imgw()]; n.sp.name = [0, 0]; if (x.kw("at")) n.at = ats(x); n.tail = x.rest(); if (/:\s*$/.test(L.text)) n.atl = 1; } else image(x, n);
      if (n.atl) n.block = many(L.block, "atl", doc); if (!x.eol()) n.bad = "Ren'Py can't read the end of this line"; return n;
    case "camera": n.type = "camera"; if (!/^\s*(at(?!\w)|:|$)/.test(x.s.slice(x.p))) n.layer = x.imgw(); if (x.kw("at")) n.at = ats(x); n.tail = x.rest(); if (L.block.length) n.block = many(L.block, "atl", doc); return n;
    case "with": n.type = "with"; q = x.p; n.expr = x.rest(); n.sp.expr = sp(x, q); return n;
    case "window": n.type = "window"; n.tail = x.rest(); return n;
    case "pause": n.type = "pause"; n.expr = x.rest(); return n;
    case "nvl": n.type = "nvl"; n.tail = x.rest(); return n;
    case "play": case "queue": case "stop": case "voice": {
      n.type = "audio"; n.act = w; if (w !== "voice") { n.channel = x.name(); if (!n.channel) break; } else n.channel = "voice"; if (w === "stop" || (w === "voice" && x.kw("sustain"))) { n.tail = x.rest(); return n; }
      q = x.p; n.file = x.expr(); n.sp.file = sp(x, q); if (n.file === null) break; const t = x.p; n.tail = x.rest(); n.sp.tail = sp(x, t); return n; }
    case "define": case "default": {
      n.type = w; if (/^-?\d/.test(x.ws().s.slice(x.p))) n.prio = x.m("-?\\d+"); q = x.p; n.name = x.dotted(); if (!n.name) break; n.sp.name = sp(x, q); if (x.s[x.ws().p] === "[") n.index = x.paren(); n.op = x.m("[+|]?="); if (!n.op) { n.type = "other"; break; } q = x.p; n.value = x.rest(); n.sp.value = sp(x, q); if (ctx !== "screen") doc.defs.push(n); return n; }
    case "image": { n.type = "image"; q = x.p; if (x.kw("side") && 0) break; n.name = []; let c; while ((c = x.imgw()) !== null) n.name.push(c); n.sp.name = sp(x, q); if (x.m("=") !== null) { q = x.p; n.value = x.rest(); n.sp.value = sp(x, q); } else if (/:\s*$/.test(L.text)) { n.atl = 1; n.block = many(L.block, "atl", doc); } else break; doc.images.push(n); return n; }
    case "layeredimage": { n.type = "layered"; n.name = []; let c; while ((c = x.imgw()) !== null) n.name.push(c); n.block = many(L.block, "keep", doc); doc.images.push(n); return n; }
    case "transform": n.type = "transform"; if (/^-?\d/.test(x.ws().s.slice(x.p))) x.m("-?\\d+"); q = x.p; n.name = x.dotted(); if (!n.name) break; n.sp.name = sp(x, q); n.params = x.paren(); n.block = many(L.block, "atl", doc); doc.transforms.push(n); return n;
    case "screen": n.type = "screen"; q = x.p; n.name = x.dotted(); if (!n.name) break; n.sp.name = sp(x, q); n.params = x.paren(); n.block = many(L.block, "screen", doc); doc.screens.push(n); return n;
    case "style": n.type = "style"; q = x.p; n.name = x.dotted(); n.sp.name = sp(x, q); n.tp = x.p; n.tail = x.rest(); n.block = many(L.block, "keep", doc); doc.styles.push(n); return n;
    case "init": if (/^init\s+offset\s*=/.test(L.text)) { n.type = "initoffset"; n.off = +(/=\s*(-?\d+)/.exec(L.text) || [0, 0])[1]; return n; } if (/^init\s+label(?!\w)/.test(L.text)) { n.type = "keep"; n.block = many(L.block, "story", doc); return n; }
      n.type = "init"; n.prio = x.m("-?\\d+"); if (x.kw("python")) { n.type = "python"; n.tail = x.rest(); n.init = 1; n.block = []; return n; }
      if (x.m(":") !== null) { n.block = many(L.block, "story", doc); return n; }
      if (!x.eol()) { const M = Object.assign({}, L, { text: L.text.slice(x.p), map: L.map ? L.map.slice(x.p) : null, a: at(L, x.p), ls: L.ls }); const y = one(M, ctx, doc); y.L = L; y.inInit = n.prio || "0"; return y; } return n;
    case "python": n.type = "python"; n.tail = x.rest(); n.block = []; return n;
    case "rpy": n.type = "rpy"; n.tail = x.rest(); return n;
    case "if": case "elif": case "else": case "while": case "for": {
      if (w === "for" && ctx === "story") break; n.type = w; q = x.p; n.cond = x.rest().replace(/:\s*$/, "").trim(); let e = x.s.length; while (e > q && /[:\s]/.test(x.s[e - 1])) e--; x.p = e; n.sp.cond = sp(x, q); if (!/:$/.test(L.text)) n.bad = "This line ends with :"; block(ctx); return n; }
    case "translate": { n.type = "translate"; n.lang = x.name(); n.id = x.dotted(); doc.tl.push(n); if (n.id === "strings") { n.pairs = []; let old = null; for (const C of L.block) { const y = new Lex(C), k = y.m(NAME), s = y.ws().p, t = y.str(); if (k === "old") old = { old: R.unq(t), L: C }; else if (k === "new" && old) { n.pairs.push({ old: old.old, new: R.unq(t), oldL: old.L, L: C, sp: sp(y, s) }); old = null; } } n.block = []; } else n.block = many(L.block, n.id === "python" ? "py" : n.id === "style" ? "keep" : "story", doc); return n; }
    case "testcase": case "testsuite": n.type = "test"; n.block = []; return n;
  }
  n.type = "other"; const y = say(L); if (y) return y; n.block = many(L.block, "keep", doc); return n;
}
function many(list, ctx, doc) {
  const out = []; if (ctx === "py") return out;
  for (const L of list) {
    let n; if (ctx === "atl") n = R.atlLine(L, doc); else if (ctx === "screen") n = scr(L, doc); else if (ctx === "keep") n = { type: "keep", sp: {}, block: many(L.block, "keep", doc) }; else n = one(L, ctx, doc);
    n.L = n.L || L; for (const c of n.block || []) if (!c.up) c.up = n;
    if (ctx === "story") { if (L.block.length && !(n.block || n.items) && n.type !== "python" && n.type !== "test" && n.type !== "translate") doc.errors.push({ line: L.block[0].line, code: "block", msg: "Nothing can be inside the line above" });
      if (n.type === "other") doc.errors.push({ line: L.line, code: "unknown", word: n.word, two: L.text.split(/\s+/).slice(0, 2).join(" "), msg: "Ren'Py doesn't know this line" }); }
    if (n.bad) doc.errors.push({ line: L.line, code: "bad", msg: n.bad });
    if ((n.type === "elif" || n.type === "else") && !(out.length && /^(if|elif|while|for|showif)$/.test(out[out.length - 1].type))) doc.errors.push({ line: L.line, code: "else", msg: "There is no if right above this" });
    if (ctx === "story" && /^(label|if|elif|else|while)$/.test(n.type) && !L.block.length && n.type !== "label") doc.errors.push({ line: L.line, code: "empty", msg: "Something has to be inside this" });
    out.push(n);
  }
  return out;
}

/* ---------- screens ---------- */
R.SL = { box: "vbox hbox fixed grid side frame window button viewport vpgrid drag draggroup mousearea nearrect dismiss areapicker imagemap transform", one: "text textbutton imagebutton label add bar vbar input key timer hotspot hotbar null on" };
const SLB = new Set((R.SL.box + " " + R.SL.one).split(" ")), POS = { text: 1, textbutton: 1, label: 1, add: 1, grid: 2, side: 1, key: 1, timer: 1, hotspot: 1, hotbar: 1, on: 1, bar: 0, use: 1 };
function props(x, n) { /* name value name value … */
  while (!x.eol()) { if (x.m(":") !== null) { n.colon = 1; break; } const s = x.p, k = x.kw("as") ? "as" : x.name(); if (k === null) { if (n.props.length || n.pos.length) n.left = x.s.slice(x.p); break; } if (k === "at" || k === "as") { } const v = x.p; let e = x.expr(); while (e !== null && x.m(",") !== null) { const f = x.expr(); let z = x.p; while (z > v && /\s/.test(x.s[z - 1])) z--; e = x.s.slice(v, z).trim(); if (f === null) break; } if (e === null) { n.left = x.s.slice(s); break; } n.props.push({ name: k, val: e, sp: sp(x, v), all: [at(x.L, s), sp(x, v)[1]], L: x.L }); }
}
function scr(L, doc) {
  const x = new Lex(L), n = { type: "ui", sp: {}, pos: [], props: [], block: [] }; const w = x.m(NAME) || x.m("\\$|\\S") || ""; n.kind = w;
  if (w === "$") { n.type = "py1"; n.code = x.rest(); return n; }
  if (w === "python") { n.type = "python"; return n; }
  if (/^(if|elif|else|for|showif|while)$/.test(w)) { n.type = w; n.cond = x.rest().replace(/:\s*$/, ""); n.block = many(L.block, "screen", doc); if (w === "while") doc.errors.push({ line: L.line, code: "while", word: "while", msg: "A screen can't use while, in any Ren'Py version. Use for, or put the while in a Python function" }); return n; }
  if (/^(default|define)$/.test(w)) { n.type = w; n.name = x.dotted(); x.m("="); const q = x.p; n.value = x.rest(); n.sp.value = sp(x, q); return n; }
  if (/^(pass|transclude|break|continue)$/.test(w)) { n.type = w; return n; }
  if (w === "use") { n.type = "use"; const e = x.kw("expression"); n.name = e ? x.expr() : x.dotted(); n.args = x.paren(); n.block = many(L.block, "screen", doc); return n; }
  if (w === "has") { const y = x.name(); n.type = "ui"; n.kind = y; n.has = 1; props(x, n); n.block = []; for (const C of L.block) { const c = scr(C, doc); c.L = C; c.up = n; if (c.type === "prop") { n.props.push(...c.props); n.pl = n.pl || []; n.pl.push(c); } else n.block.push(c); } return n; }
  if (SLB.has(w)) {
    let k = POS[w] || 0; if ((w === "bar" || w === "vbar") && 0) k = 1; while (k-- > 0) { x.ws(); const s = x.p, e = x.expr(); if (e === null) break; n.pos.push({ val: e, sp: sp(x, s) }); }
    props(x, n); if (w === "transform" || w === "add") { /* may hold movement */ }
    for (const C of L.block) { const c = scr(C, doc); c.L = C; c.up = n; if (c.type === "prop") { n.props.push(...c.props); n.pl = n.pl || []; n.pl.push(c); } else n.block.push(c); }
    if (n.left) doc.errors.push({ line: L.line, code: "ui", msg: "Ren'Py can't read this part: " + n.left.slice(0, 40) }); return n;
  }
  /* a line of settings, or a part made by the game's own Python */
  if (/^at$/.test(w) && /^at\s+transform\s*:/.test(L.text)) { n.type = "keep"; try { n.atl = many(L.block, "atl", { errors: [] }); } catch (e) {} return n; }
  const y = new Lex(L); props(y, n); if (n.props.length && !n.left && !L.block.length) { n.type = "prop"; return n; }
  n.type = "own"; n.props = []; n.block = many(L.block, "screen", doc); return n;
}

/* ---------- movement (ATL): one line; what it does is in atl.js ---------- */
R.WARP = /^(linear|ease|easein|easeout|(ease|easein|easeout)_(quad|cubic|quart|quint|expo|circ|back|elastic|bounce)|instant)$/;
R.atlLine = function (L, doc) {
  const x = new Lex(L), n = { type: "atl", sp: {}, block: [], props: [] }, s = L.text; let m;
  if ((m = /^(block|parallel|contains|choice|on)(?!\w)/.exec(s)) && /:\s*$/.test(s)) { x.m(NAME); n.k = m[1]; n.arg = x.rest().replace(/:\s*$/, "").trim(); n.block = many(L.block, "atl", doc); return n; }
  if ((m = /^(pass|animation|repeat|time|function|event|pause|contains|inherit)(?!\w)/.exec(s))) { x.m(NAME); n.k = m[1]; const q = x.p; n.arg = x.rest(); n.sp.arg = sp(x, q); return n; }
  let q = x.p, w = x.m(NAME); n.k = "set";
  if (w && (R.WARP.test(w) || w === "warp")) { n.k = "warp"; if (w === "warp") w = "warp " + x.expr(); n.warp = w; n.sp.warp = sp(x, q); q = x.p; n.dur = x.expr(false) || "0"; n.sp.dur = sp(x, q); { const y = new Lex(L); y.p = x.p; const t = y.expr(false); if (t !== null && !/^(clockwise|counterclockwise|circles)$/.test(t) && y.eol()) { n.to = t; x.p = y.p; return n; } } if (x.m(":") !== null) { for (const C of L.block) { const c = R.atlLine(C, doc); c.L = C; n.props.push(...c.props); } return n; } } else x.p = q;
  while (!x.eol()) { q = x.p; const k = x.m("clockwise(?!\\w)|counterclockwise(?!\\w)") || x.name(); if (k === null || (n.k === "set" && !n.props.length && !R.ATLP.has(k) && !/^(u|gl)_\w/.test(k))) { x.p = q; break; } if (/clockwise/.test(k)) { n.props.push({ name: k, val: "1", sp: sp(x, q) }); n.turn = k[0] === "c" && k[1] === "l" ? 1 : -1; continue; } const v = x.p, e = x.expr(false) === null ? null : (x.p = v, x.expr()); if (e === null) { x.p = q; break; } const p = { name: k, val: e, sp: sp(x, v), knots: [] }; while (x.kw("knot")) p.knots.push(x.expr()); n.props.push(p); }
  if (!x.eol()) { if (n.k === "set" && !n.props.length) { n.k = "child"; const q2 = x.p; n.arg = x.expr() || x.rest(); n.sp.arg = sp(x, q2); if (x.kw("with")) n.with = x.expr(); if (!x.eol()) { n.k = "own"; x.rest(); } } else { n.left = x.rest(); } }
  return n;
};
R.ATLP = new Set("pos xpos ypos xycenter xcenter ycenter anchor xanchor yanchor xanchoraround yanchoraround align xalign yalign offset xoffset yoffset subpixel zoom xzoom yzoom rotate rotate_pad transform_anchor alpha additive around angle radius alignaround crop crop_relative corner1 corner2 xysize xsize ysize fit size maxsize matrixcolor blur nearest mesh mesh_pad shader gl_pixel_perfect gl_mipmap gl_blend_func perspective zpos zzoom point_to orientation matrixtransform matrixanchor matrixanchorparent xpan ypan xtile ytile delay events show_cancels_hide poi xrotate yrotate zrotate xaround yaround anchoraround anchorradius anchorangle".split(" "));

/* ---------- a whole file ---------- */
R.read = function (text) {
  const { list, errors } = R.lines(text), top = R.tree(list, errors), doc = { text, errors, list, labels: [], defs: [], images: [], transforms: [], screens: [], styles: [], tl: [], lastLabel: null };
  doc.nodes = many(top, "story", doc); doc.count = text.split("\n").length; return doc;
};
R.walk = function (nodes, f, up) { for (const n of nodes) { if (f(n, up) === false) continue; if (n.type === "menu") { for (const i of n.block) { f(i, n); if (i.block) R.walk(i.block, f, i); } } else if (n.block) R.walk(n.block, f, n); } };

/* ---------- changing the text ---------- */
R.apply = function (text, edits) { let t = text; for (const e of edits.slice().sort((a, b) => b.a - a.a || b.b - a.b)) t = t.slice(0, e.a) + e.t + t.slice(e.b); return t; };
const nlOf = (t) => /\r\n/.test(t) ? "\r\n" : "\n";
R.sp = sp;
R.pad = (n) => " ".repeat(n);
/* put whole lines in, before or after a statement (with everything inside it) */
R.insert = function (text, n, lines, after) { const nl = nlOf(text), L = n.L, ind = R.pad(L.indent), t = [].concat(lines).map((x) => ind + x + nl).join(""); if (!after) return { a: L.ls, b: L.ls, t }; const p = L.le2; return text[p - 1] === "\n" || !p ? { a: p, b: p, t } : { a: p, b: p, t: nl + t.slice(0, -nl.length) }; };
/* what stands right after a label's block without being indented under it, and the same indented (the story stays the same).
   It ends at the first line that isn't part of the story (a define, a screen…): those stay where they are */
R.loose = (l) => { const up = l.up ? l.up.block : (l.D || {}).nodes || [], o = []; for (let i = up.indexOf(l) + 1; i > 0 && i < up.length && (l.rest || []).includes(up[i]); i++) o.push(up[i]); return o; };
R.tidy = (text, l) => { const o = R.loose(l); if (!o.length) return null; const by = (l.block.length ? l.block[0].L.indent : l.L.indent + 4) - o[0].L.indent, a = o[0].L.ls, b = o[o.length - 1].L.le2; return by > 0 ? { a, b, t: text.slice(a, b).split("\n").map((x) => x.trim() ? R.pad(by) + x : x).join("\n") } : null; };
R.remove = (n) => ({ a: n.L.ls, b: n.L.le2, t: "" });
R.move = function (text, n, to, after) { const body = text.slice(n.L.ls, n.L.le2), nl = nlOf(text), d = to.L.indent - n.L.indent; let b = body.endsWith("\n") ? body : body + nl; if (d) b = b.split("\n").map((l) => !l.trim() ? l : d > 0 ? R.pad(d) + l : l.replace(new RegExp("^ {0," + -d + "}"), "")).join("\n"); const p = after ? to.L.le2 : to.L.ls; if (p > n.L.ls && p < n.L.le2) return null; return [R.remove(n), { a: p, b: p, t: (p && text[p - 1] !== "\n" ? nl : "") + b }]; };
R.setSay = function (n, v) { v = Object.assign({ who: n.who, attrs: n.attrs, temp: n.temp, what: n.what }, v); const out = []; if (v.who) out.push(v.who); if (v.who && v.attrs && v.attrs.length) out.push(...v.attrs); if (v.who && v.temp && v.temp.length) out.push("@", ...v.temp);
  out.push(v.what === n.what ? n.q : n.paras ? '"""' + String(v.what).replace(/\\/g, "\\\\").replace(/"""/g, '\\"""').split("\n").join("\n\n" + R.pad(n.L.indent)) + '"""' : R.quote(v.what, /^'/.test(n.q) ? "'" : '"')); return { a: n.sp.head[0], b: n.sp.head[1], t: out.join(" ") }; };
R.showLine = function (v) { let s = v.type + " " + (v.expr ? "expression " + v.expr : (v.name || []).join(" ")); if (v.as) s += " as " + v.as; if (v.at && v.at.length) s += " at " + v.at.join(", "); if (v.behind && v.behind.length) s += " behind " + v.behind.join(", "); if (v.layer) s += " onlayer " + v.layer; if (v.zorder) s += " zorder " + v.zorder; if (v.with) s += " with " + v.with; return s + (v.atl ? ":" : ""); };
R.setShow = (n, v) => ({ a: n.L.a, b: n.L.b, t: R.showLine(Object.assign({}, n, v)) });
R.setSpan = (span, t) => ({ a: span[0], b: span[1], t });

/* ---------- names of the lines in translation files ---------- */
function md5(str) { const b = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(str) : Buffer.from(str, "utf8"), n = b.length, w = new Int32Array(((n + 8 >> 6) + 1) * 16); for (let i = 0; i < n; i++) w[i >> 2] |= b[i] << (i % 4 * 8); w[n >> 2] |= 0x80 << (n % 4 * 8); w[w.length - 2] = n * 8; w[w.length - 1] = Math.floor(n / 0x20000000);
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21], K = md5.K || (md5.K = Int32Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0)); let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
  for (let o = 0; o < w.length; o += 16) { let A = a0, B = b0, C = c0, D = d0; for (let i = 0; i < 64; i++) { let F, g; if (i < 16) { F = (B & C) | (~B & D); g = i; } else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; } else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; } else { F = C ^ (B | ~D); g = 7 * i % 16; } F = F + A + K[i] + w[o + g] | 0; A = D; D = C; C = B; const s = S[(i >> 4) * 4 + i % 4]; B = B + (F << s | F >>> 32 - s) | 0; } a0 = a0 + A | 0; b0 = b0 + B | 0; c0 = c0 + C | 0; d0 = d0 + D | 0; }
  return [a0, b0, c0, d0].map((v) => [0, 8, 16, 24].map((s) => (v >>> s & 255).toString(16).padStart(2, "0")).join("")).join(""); }
R.md5 = md5;
R.sayCode = function (n, what) { const o = []; if (n.who) o.push(n.who); if (n.attrs) o.push(...n.attrs); if (n.temp && n.temp.length) o.push("@", ...n.temp); o.push(R.quote(what === undefined ? n.what : what)); if (n.nointeract || n.inMenu) o.push("nointeract"); if (n.id) o.push("id", n.id); if (n.args) o.push(n.args); if (n.with) o.push("with", n.with); return o.join(" "); };
/* every line of a file that can be translated, with the name Ren'Py gives it. taken: names already used by other files */
R.tlIds = function (doc, taken, onlySay) {
  const out = []; let label = null, alt = null, group = []; taken = taken || new Set(); const pre = new Set(); R.walk(doc.nodes, (n) => { if (n.type === "say" && n.id) pre.add(n.id); });
  const uniq = (base, d) => { const b = base === null ? d : base.replace(/\./g, "_") + "_" + d; let s = b, i = 0; while (taken.has(s) || pre.has(s)) s = b + "_" + ++i; return s; };
  const flush = () => { if (!group.length) return; let g = group; if (onlySay && g.some((i) => i.n.type === "say")) g = g.filter((i) => i.n.type === "say"); const d = md5(g.map((i) => i.code + "\r\n").join("")).slice(0, 8); let id = uniq(label, d), a = null; const ex = group.map((i) => i.n.id).filter(Boolean).pop(); if (alt !== null) { a = uniq(alt, d); id = ex || id; } else if (ex) { a = id; id = ex; } taken.add(id); if (a) taken.add(a); out.push({ id, alt: a, items: group, node: group[group.length - 1].n, label }); group = []; };
  const go = (nodes) => { for (const n of nodes) {
      if (n.type === "label" || (n.type === "menu" && n.name)) { if (!n.hide) { if (n.name[0] === "_") alt = n.name; else { label = n.name; alt = null; } } if (n.type === "label") { flushIf(n); go(n.block); flush(); continue; } }
      if (n.type === "say") { if (n.paras) for (const p of n.paras) { group.push({ n, code: p === "{clear}" ? "nvl clear" : R.sayCode(n, p), what: p }); if (p !== "{clear}") flush(); } else { group.push({ n, code: R.sayCode(n), what: n.what }); flush(); } continue; }
      if ((n.type === "audio" && n.act === "voice") || n.type === "nvl") { group.push({ n, code: n.L.text }); continue; }
      flush(); if (n.type === "translate" || n.type === "python" || n.type === "screen") continue;
      if (n.type === "menu") { if (n.say) { group.push({ n: n.say, code: R.sayCode(n.say), what: n.say.what }); flush(); } for (const i of n.items) { go(i.block); flush(); } } else if (n.block && /^(if|elif|else|while|init|keep)$/.test(n.type)) { go(n.block); flush(); }
    } };
  const flushIf = () => flush(); go(doc.nodes); flush(); return out;
};
root.RPY = R; if (typeof module !== "undefined") module.exports = R;
})(typeof window !== "undefined" ? window : globalThis);
