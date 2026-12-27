/* aGoldenNovelMaker: what the player would see. val() works out a value written in the script, atl() plays a movement,
   Story follows the script line by line (who stands where, which background, which music) and makes the tree. */
(function (root) {
"use strict";
const R = root.RPY || require("./rpy.js"), S = {};

/* ---------- values: numbers, texts, lists, sums and named things; anything else is undefined ---------- */
class NoVal extends Error {}
S.val = function (src, env) {
  if (src == null) return undefined; const s = String(src); let p = 0; env = env || {};
  const ws = () => { while (/\s/.test(s[p] || "")) p++; }, m = (re) => { ws(); const r = new RegExp(re.source || re, "y"); r.lastIndex = p; const x = r.exec(s); if (x) p = r.lastIndex; return x; }, no = () => { throw new NoVal(); };
  const seq = (end) => { const a = []; a.kw = {}; for (; ;) { ws(); if (s[p] === end) { p++; return a; } const k = m(/([A-Za-z_]\w*)\s*=(?!=)/); let q = p, v; try { v = cond(); ws(); if (s[p] !== "," && s[p] !== end) no(); } catch (e) { if (!(e instanceof NoVal)) throw e; p = q; let d = 0; while (p < s.length && (d || (s[p] !== "," && s[p] !== end))) { if ("([{".includes(s[p])) d++; if (")]}".includes(s[p])) d--; if (s[p] === '"' || s[p] === "'") { const c = s[p++]; while (p < s.length && s[p] !== c) p += s[p] === "\\" ? 2 : 1; } p++; } v = undefined; } if (k) a.kw[k[1]] = v; else a.push(v); ws(); if (s[p] === ",") { p++; a.comma = 1; continue; } if (s[p] !== end) no(); } };
  const atom = () => { let x; ws(); if ((x = m(/[urURfF]{0,2}("""|'''|"|'|`)/))) { const q = x[1], a = p; while (p < s.length && !s.startsWith(q, p)) p += s[p] === "\\" ? 2 : 1; if (p >= s.length) no(); const t = s.slice(a, p); p += q.length; let v = /r/i.test(x[0]) ? t : t.replace(/\\(n|t|u([0-9a-fA-F]{4})|[\s\S])/g, (y, c, u) => u ? String.fromCharCode(parseInt(u, 16)) : c === "n" ? "\n" : c === "t" ? "\t" : c); ws(); if (/["']/.test(s[p] || "")) { const w = atom(); if (typeof w === "string") v += w; } return v; }
    if ((x = m(/0x[0-9a-fA-F]+|(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/))) return /\.|[eE]/.test(x[0]) && !/^0x/.test(x[0]) ? new S.F(parseFloat(x[0])) : Number(x[0]);
    if (s[p] === "(") { p++; const a = seq(")"); if (a.length === 1 && !a.comma) { if (a[0] === undefined) no(); return a[0]; } return a; } if (s[p] === "[") { p++; return seq("]"); }
    if (s[p] === "{") { p++; const o = {}; for (; ;) { ws(); if (s[p] === "}") { p++; return o; } const k = cond(); if (!m(/:/)) no(); o[S.raw(k)] = cond(); ws(); if (s[p] === ",") p++; else if (s[p] !== "}") no(); } }
    if ((x = m(/[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*/))) { const n = x[0]; if (n === "True") return true; if (n === "False") return false; if (n === "None") return null; ws(); if (s[p] === "(") { p++; const a = seq(")"); if (/^(_|__|_p|___)$/.test(n)) return a[0]; if (/^(int|round|abs|min|max|float|len)$/.test(n)) { const v = a.map(S.raw); if (v.some((y) => y === undefined)) no(); return n === "int" ? Math.trunc(v[0]) : n === "float" ? new S.F(+v[0]) : n === "len" ? v[0].length : Math[n](...v); } if (n === "gui.scale") return a[0]; if (/^(absolute|position)$/.test(n)) return a[0]; return { call: n, args: a, kw: a.kw }; }
      const v = typeof env === "function" ? env(n) : env[n]; if (v === undefined) no(); return v; } no(); };
  const post = () => { let v = atom(); for (; ;) { ws(); if (s[p] === "[") { p++; const i = seq("]")[0]; if (v == null || i === undefined) no(); v = v[S.raw(i) < 0 ? v.length + S.raw(i) : S.raw(i)]; if (v === undefined) no(); } else return v; } };
  const un = () => { if (m(/-(?!-)/)) return op("-", 0, un()); if (m(/\+/)) return un(); const a = post(); if (m(/\*\*/)) return op("**", a, un()); return a; };
  const op = (o, a, b) => { const f = a instanceof S.F || b instanceof S.F, x = S.raw(a), y = S.raw(b); if (o === "+" && typeof x === "string" && typeof y === "string") return x + y; if (o === "+" && Array.isArray(x) && Array.isArray(y)) return x.concat(y); if (typeof x !== "number" || typeof y !== "number") no(); const r = o === "+" ? x + y : o === "-" ? x - y : o === "*" ? x * y : o === "/" ? x / y : o === "//" ? Math.floor(x / y) : o === "%" ? ((x % y) + y) % y : Math.pow(x, y); return f || o === "/" ? new S.F(r) : r; };
  const mul = () => { let a = un(), x; while ((x = m(/\/\/|\*(?!\*)|\/|%/))) a = op(x[0], a, un()); return a; }, add = () => { let a = mul(), x; while ((x = m(/[-+]/))) a = op(x[0], a, mul()); return a; };
  const cmp = () => { const a = add(), x = m(/==|!=|<=|>=|<|>|is\s+not\b|is\b/); if (!x) return a; const b = add(), u = S.raw(a), w = S.raw(b); switch (x[0]) { case "==": case "is": return u === w; case "!=": return u !== w; case "<": return u < w; case ">": return u > w; case "<=": return u <= w; case ">=": return u >= w; } return u !== w; };
  const not = () => m(/not\b/) ? !S.raw(not()) : cmp(), and = () => { let a = not(); while (m(/and\b/)) { const b = not(); a = S.raw(a) ? b : a; } return a; }, or = () => { let a = and(); while (m(/or\b/)) { const b = and(); a = S.raw(a) ? a : b; } return a; };
  const cond = () => { const a = or(); if (m(/if\b/)) { const c = or(); if (!m(/else\b/)) no(); const b = cond(); return S.raw(c) ? a : b; } return a; };
  try { const v = cond(); ws(); if (s[p] === ",") { const a = [v]; while (s[p] === ",") { p++; ws(); if (p >= s.length) break; a.push(cond()); ws(); } if (p < s.length) return undefined; return a; } return p < s.length ? undefined : v; } catch (e) { if (e instanceof NoVal) return undefined; throw e; }
};
/* a number written with a point: 1.0 is "the whole width", 1 is one pixel */
S.F = class { constructor(v) { this.v = v; } valueOf() { return this.v; } };
S.raw = (v) => v instanceof S.F ? v.v : v;

/* ---------- movement ---------- */
const B = { quad: 2, cubic: 3, quart: 4, quint: 5 }, bounce = (t) => { const n = 7.5625, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984375; };
const OUT = { expo: (t) => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t), circ: (t) => Math.sqrt(1 - (t - 1) * (t - 1)), back: (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2), elastic: (t) => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * 2 * Math.PI / 3) + 1, bounce };
/* Ren'Py's names: easein slows down at the end, easeout starts slowly */
S.warp = function (w, t) { if (t <= 0) return 0; if (t >= 1) return 1; if (w === "linear") return t; if (w === "ease") return .5 - Math.cos(Math.PI * t) / 2; if (w === "easein") return Math.cos((1 - t) * Math.PI / 2); if (w === "easeout") return 1 - Math.cos(t * Math.PI / 2); if (w === "instant") return 1; const m = /^(easein|easeout|ease)_(\w+)$/.exec(w); if (!m) return t; const o = B[m[2]] ? (x) => 1 - Math.pow(1 - x, B[m[2]]) : OUT[m[2]] || ((x) => x); return m[1] === "easein" ? o(t) : m[1] === "easeout" ? 1 - o(1 - t) : t < .5 ? (1 - o(1 - 2 * t)) / 2 : .5 + o(2 * t - 1) / 2; };
const PAIR = { pos: ["xpos", "ypos"], anchor: ["xanchor", "yanchor"], align: ["xalign", "yalign"], offset: ["xoffset", "yoffset"], xycenter: ["xcenter", "ycenter"], xysize: ["xsize", "ysize"], around: ["xaround", "yaround"], alignaround: ["xaround", "yaround"] };
const put = (o, k, v) => { if (v === undefined) return; if (PAIR[k] && Array.isArray(v)) { put(o, PAIR[k][0], v[0]); put(o, PAIR[k][1], v[1]); return; } if (k === "xalign") { o.xpos = v; o.xanchor = v; return; } if (k === "yalign") { o.ypos = v; o.yanchor = v; return; } if (k === "xcenter") { o.xpos = v; o.xanchor = new S.F(.5); return; } if (k === "ycenter") { o.ypos = v; o.yanchor = new S.F(.5); return; } o[k] = v; };
const mix = (a, b, t) => { if (Array.isArray(b) && Array.isArray(a)) return b.map((x, i) => mix(a[i], x, t)); const x = S.raw(a), y = S.raw(b); if (typeof x !== "number" || typeof y !== "number") return t >= 1 ? b : a === undefined ? b : a; const v = x + (y - x) * t; return b instanceof S.F || a instanceof S.F ? new S.F(v) : v; };
S.START = { xpos: 0, ypos: 0, xanchor: 0, yanchor: 0, xoffset: 0, yoffset: 0, zoom: new S.F(1), xzoom: new S.F(1), yzoom: new S.F(1), alpha: new S.F(1), rotate: 0, blur: 0, angle: 0, radius: 0 };
/* Ren'Py's own places */
const f = (v) => new S.F(v), P = (x, y) => ({ xpos: f(x), xanchor: f(x), ypos: f(y), yanchor: f(y) });
S.OWN = { "default": P(.5, 1), left: P(0, 1), right: P(1, 1), center: P(.5, 1), truecenter: P(.5, .5), topleft: P(0, 0), topright: P(1, 0), top: P(.5, 0), offscreenleft: { xpos: f(0), xanchor: f(1), ypos: f(1), yanchor: f(1) }, offscreenright: { xpos: f(1), xanchor: f(0), ypos: f(1), yanchor: f(1) }, reset: Object.assign({}, S.START) };
/* plays the lines of a movement up to second t. Gives back { t: seconds left over, pic, busy }. env: values of its settings; ctx: { find(name) } */
S.play = function (lines, t, st, env, ctx, ev) {
  ctx = ctx || {}; const num = (e, d) => { const v = S.raw(S.val(e, env)); return typeof v === "number" ? v : d; }; let used = 0, i = 0, r;
  const run1 = (n, t) => { switch (n.k) {
      case "set": for (const p of n.props) put(st, p.name, S.val(p.val, env)); return 0;
      case "warp": { const d = num(n.dur, 0), k = d > 0 ? S.warp(n.warp, t / d) : 1, to = {}; for (const p of n.props) { if (/clockwise/.test(p.name)) continue; put(to, p.name, S.val(p.val, env)); } for (const p in to) st[p] = mix(st[p] === undefined ? S.START[p] : st[p], to[p], t >= d ? 1 : k); return d; }
      case "pause": return num(n.arg, 0);
      case "child": { const v = S.val(n.arg, env); if (typeof v === "number" || v instanceof S.F) return S.raw(v); if (typeof v === "string") { st.pic = v; return 0; } const nm = (R.args(n.arg || "") || {}).fn || n.arg; const tr = ctx.find && ctx.find(nm, n.arg); if (tr && (ctx.deep = (ctx.deep || 0) + 1) < 12) { const q = S.play(tr.lines, t, st, tr.env, ctx, ev); ctx.deep--; return q.busy ? Infinity : t - q.t; } if (S.OWN[nm]) Object.assign(st, S.OWN[nm]); return 0; }
      case "block": case "contains": { if (!n.block.length) return 0; const q = S.play(n.block, t, st, env, ctx, ev); return q.busy ? Infinity : t - q.t; }
      case "time": return Math.max(0, num(n.arg, 0) - used); }
    return 0; };
  const ons = lines.filter((n) => n.k === "on");
  if (ons.length) { const g = (e) => ons.find((n) => n.arg.split(",").map((x) => x.trim()).includes(e)); const n = g(ev || "show") || (ev === "hide" ? null : g("appear") || g("start") || g("default") || g("idle")); for (const x of lines) if (x.k === "set") run1(x, 0); if (!n) return { t, busy: false }; const q = S.play(n.block, t, st, env, ctx, ev); if (q.busy || ev === "hide") return q; const d = g("default") || g("idle"); return d && d !== n ? S.play(d.block, q.t, st, env, ctx, ev) : q; }
  let guard = 0;
  while (i < lines.length) { const n = lines[i]; if (++guard > 4000) return { t: 0, busy: true };
    if (n.k === "repeat") { const T = used, times = n.arg ? num(n.arg, 1) : Infinity; if (T <= 0) return { t, busy: false }; const loops = Math.min(times - 1, Math.floor(t / T)); if (loops >= times - 1 && t >= T * (times - 1)) { t -= T * (times - 1); i++; if (times > 1) return replay(lines, t, st, env, ctx, ev, i); return { t, busy: false }; } const rest = lines.slice(0, i), q = S.play(rest, t - loops * T, st, env, ctx, ev); return { t: 0, busy: true, q }; }
    if (n.k === "parallel") { const g = []; while (lines[i] && lines[i].k === "parallel") g.push(lines[i++]); const base = Object.assign({}, st); let longest = 0, busy = false; for (const p of g) { const c = Object.assign({}, base), q = S.play(p.block, t, c, env, ctx, ev); for (const k in c) if (c[k] !== base[k]) st[k] = c[k]; if (q.busy) busy = true; else longest = Math.max(longest, t - q.t); } if (busy) return { t: 0, busy: true }; used += longest; t -= longest; continue; }
    if (n.k === "choice") { let c = n; while (lines[i] && lines[i].k === "choice") i++; r = S.play(c.block, t, st, env, ctx, ev); if (r.busy) return r; used += t - r.t; t = r.t; continue; }
    const d = run1(n, t); if (d > t) return { t: 0, busy: true }; used += d; t -= d; i++; }
  return { t, busy: false };
};
function replay(lines, t, st, env, ctx, ev, from) { const a = lines.slice(0, from - 1), q = S.play(a, t, st, env, ctx, ev); return q.busy ? q : S.play(lines.slice(from), q.t, st, env, ctx, ev); }
/* how long a movement takes; endless ones say Infinity */
S.length = function (lines, env, ctx, ev) { const q = S.play(lines, 600, {}, env, ctx, ev); return q.busy ? Infinity : Math.round((600 - q.t) * 1000) / 1000; };

/* ---------- the whole project ---------- */
class Story {
  /* docs: { "script.rpy": read(…) }; pics: names of the pictures in the image folders, "mira happy" -> path */
  constructor(docs, pics) { this.docs = docs; this.pics = pics || {}; this.labels = {}; this.chars = {}; this.vals = {}; this.trans = {}; this.imgs = {}; this.screens = {}; this.dup = [];
    const V = {}; const env = (n) => V[n];
    for (const file in docs) { const d = docs[file]; for (const x of d.defs) { const m = /^\s*([\w.]*)\s*\(/.exec(x.value || ""); x.file = file; if (m && /(^|\.)(Character|DynamicCharacter|ADVCharacter|NVLCharacter)$/.test(m[1])) { const v = S.val(x.value, env) || {}; const kw = v.kw || {}, a = v.args || []; this.chars[x.name] = { id: x.name, name: a[0] === undefined ? kw.name : a[0], color: kw.color || kw.who_color, image: kw.image, kind: kw.kind, node: x, file, kw }; } else { const v = S.val(x.value, env); if (v !== undefined) V[x.name] = v; } this.vals[x.name] = x; }
      for (const t of d.transforms) { t.file = file; this.trans[t.name] = t; } for (const i of d.images) { i.file = file; this.imgs[i.name.join(" ")] = i; } for (const s of d.screens) { s.file = file; this.screens[s.name] = s; } for (const l of d.labels) { l.file = file; if (this.labels[l.name]) this.dup.push(l); else this.labels[l.name] = l; } }
    this.env = V; this.names = new Set([...Object.keys(this.imgs), ...Object.keys(this.pics)]); this.byTag = {}; for (const n of this.names) { const w = n.split(" "); (this.byTag[w[0]] = this.byTag[w[0]] || []).push(w); }
    this.follow(); }
  find(name, src) { const t = this.trans[name]; if (!t) return null; const env = Object.assign({}, this.env), ps = R.args("x" + (t.params || "()")), a = src ? R.args(src) : null; ps.list.forEach((p, i) => { const k = p.name || p.val; let v = p.name ? S.val(p.val, this.env) : undefined; if (a) { const g = a.list.find((y) => y.name === k) || (a.list[i] && !a.list[i].name ? a.list[i] : null); if (g) v = S.val(g.val, this.env); } env[k] = v; }); return { lines: t.block, env, node: t }; }
  /* where a picture stands: its at list played up to second t */
  place(at, t, ev, atl) { const st = Object.assign({}, S.START, S.OWN.default), ctx = { find: (n, s) => this.find(n, s) }; let busy = false; for (const e of at || []) { const nm = ((R.args(e) || {}).fn) || e, tr = this.find(nm, e); if (tr) busy = S.play(tr.lines, t === undefined ? 1e6 : t, st, tr.env, ctx, ev).busy || busy; else if (S.OWN[e]) Object.assign(st, S.OWN[e]); else { const v = S.val(e, this.env); if (v && /^(Position|Transform)$/.test(v.call)) for (const k in v.kw) put(st, k, v.kw[k]); } } if (atl) busy = S.play(atl, t === undefined ? 1e6 : t, st, this.env, ctx, ev).busy || busy; st.busy = busy; return st; }
  /* the picture Ren'Py picks: what is asked for, keeping as much as it can of what is showing */
  pick(name, now) { const full = name.join(" "); if (this.names.has(full)) return full; const l = this.byTag[name[0]]; if (!l) return full; const minus = name.filter((a) => a[0] === "-").map((a) => a.slice(1)), want = name.slice(1).filter((a) => a[0] !== "-"), keep = (now ? now.split(" ").slice(1) : []).filter((a) => !minus.includes(a)); let best = null, score = -1, tie = false; for (const w of l) { const at = w.slice(1); if (!want.every((a) => at.includes(a)) || !at.every((a) => want.includes(a) || keep.includes(a))) continue; const s = at.length; if (s > score) { best = w; score = s; tie = false; } else if (s === score) tie = true; } if (best) return best.join(" "); return full; }
  follow() { /* walks from start through every jump, and leaves on each statement what is on screen there (n.st) */
    this.inc = {}; this.edges = []; const done = new Set(), queue = []; const Z = { shows: [], music: null, sound: null };
    const to = (l, st, from, how, n) => { this.edges.push({ from, to: l, how, n }); (this.inc[l] = this.inc[l] || []).push({ from, how, n }); if (this.labels[l] && !done.has(l)) { done.add(l); queue.push([this.labels[l], st]); } };
    const step = (n, st) => { const o = { shows: st.shows, music: st.music, sound: st.sound, nvl: st.nvl }; const lay = n.layer || "master";
      if (n.type === "scene") { o.shows = st.shows.filter((s) => s.layer !== lay); if (n.name && n.name.length) o.shows = o.shows.concat([{ tag: n.tag, name: n.expr ? n.expr : this.pick(n.name), at: n.at, atl: n.atl ? n.block : null, layer: lay, bg: 1, n }]); }
      else if (n.type === "show" && n.name && n.name.length) { const old = st.shows.find((s) => s.tag === n.tag && s.layer === lay), e = { tag: n.tag, name: n.expr ? n.expr : this.pick(n.name, old && old.name), at: n.at && n.at.length ? n.at : old ? old.at : [], atl: n.atl ? n.block : (old && !(n.at && n.at.length) ? old.atl : null), layer: lay, z: n.zorder ? S.raw(S.val(n.zorder, this.env)) || 0 : old ? old.z : 0, n, bg: old && old.bg }; let a = st.shows.slice(); if (old) a[a.indexOf(old)] = e; else { let i = a.length; const bh = a.findIndex((s) => (n.behind || []).includes(s.tag)); if (bh >= 0) i = bh; a.splice(i, 0, e); } o.shows = a; }
      else if (n.type === "hide") o.shows = st.shows.filter((s) => s.tag !== n.tag);
      else if (n.type === "audio") { const c = n.channel; if (c === "music") o.music = n.act === "stop" ? null : n; else if (c === "sound") o.sound = n.act === "stop" ? null : n; }
      else if (n.type === "say" && (n.attrs || n.temp)) { const c = this.chars[n.who], tag = c && c.image, all = (n.attrs || []).concat(n.temp || []), old = tag && st.shows.find((s) => s.tag === tag); if (old) { o.shows = st.shows.map((s) => s === old ? Object.assign({}, s, { name: this.pick([old.name.split(" ")[0], ...all], old.name) }) : s); n.st = o; if (n.temp) return n.attrs ? Object.assign({}, o, { shows: st.shows.map((s) => s === old ? Object.assign({}, s, { name: this.pick([old.name.split(" ")[0], ...n.attrs], old.name) }) : s) }) : st; return o; } n.st = st; return st; }
      n.st = o; return o; };
    for (const k in this.labels) { const l = this.labels[k]; l.seen = l.lone = 0; l.next = null; }      // a file read earlier is used again
    const run = (nodes, st, L) => { /* gives back what is on screen after, or null when the story has gone somewhere else */
      let cur = st; for (let i = 0; i < nodes.length; i++) { const n = nodes[i]; n.lab = L; n.dead = 0; if (cur === null) { cur = n.type === "label" ? st : Z; n.dead = n.type !== "label" && n.type !== "keep"; }
        if (n.type === "label") { if (!done.has(n.name)) { done.add(n.name); to(n.name, cur, L, "on"); } n.st = cur; cur = run(n.block, cur, n); continue; }
        if (n.type === "menu") { n.st = cur; if (n.say) { n.say.lab = L; cur = step(n.say, cur); } if (n.capNode) n.capNode.st = cur; let after = null; for (const c of n.items) { c.st = cur; c.lab = L; const r = run(c.block, cur, L); if (r && !after) after = r; } cur = n.items.length ? after : cur; continue; }
        if (/^(if|elif|else|while)$/.test(n.type)) { const g = [n]; if (n.type === "if") while (nodes[i + 1] && /^(elif|else)$/.test(nodes[i + 1].type)) g.push(nodes[++i]); let after = null; for (const c of g) { c.st = cur; c.lab = L; const r = run(c.block, cur, L); if (r && !after) after = r; } const all = g[g.length - 1].type === "else"; cur = after || (all ? null : cur); continue; }
        if (n.type === "jump") { n.st = cur; if (n.target) to(n.target, cur, L, "jump", n); cur = null; continue; }
        if (n.type === "call") { n.st = cur; if (n.target) to(n.target, cur, L, "call", n); continue; }
        if (n.type === "return") { n.st = cur; cur = null; continue; }
        if (n.type === "init" || n.type === "keep" || n.type === "translate") { if (n.block && n.type !== "translate") run(n.block, cur, L); continue; }
        cur = step(n, cur); }
      return cur; };
    const lab = (l, st) => { l.st = st; const end = l.type === "menu" ? run([l], st, l) : run(l.block, st, l); l.falls = end !== null; if (l.falls) { const up = l.up ? l.up.block : this.docs[l.file].nodes, nx = up[up.indexOf(l) + 1]; if (nx && nx.type === "label") { l.next = nx.name; to(nx.name, end, l, "on"); } } };
    const go = () => { while (queue.length) { const [l, st] = queue.shift(); if (!l.seen) { l.seen = 1; lab(l, st); } } };
    for (const s of ["start", "splashscreen"]) if (this.labels[s] && !done.has(s)) { done.add(s); queue.push([this.labels[s], Z]); go(); }
    for (const k in this.labels) if (!done.has(k)) { done.add(k); this.labels[k].lone = 1; queue.push([this.labels[k], Z]); go(); } }
  /* the tree of one label: boxes under each other, choices side by side */
  tree(l) { const items = (nodes) => { const out = []; let pre = []; const push = (o) => { o.pre = pre; pre = []; out.push(o); };
      for (let i = 0; i < nodes.length; i++) { const n = nodes[i]; if (n.type === "say") push({ t: "line", n }); else if (n.type === "menu") { push({ t: "menu", n, br: n.items.map((c) => ({ cap: c.caption, cond: c.cond, n: c, items: items(c.block) })) }); }
        else if (n.type === "if") { const g = [n]; while (nodes[i + 1] && /^(elif|else)$/.test(nodes[i + 1].type)) g.push(nodes[++i]); push({ t: "if", n, br: g.map((c) => ({ cap: c.type === "else" ? "otherwise" : c.cond, n: c, items: items(c.block), cnd: 1 })) }); }
        else if (n.type === "while") push({ t: "while", n, br: [{ cap: "as long as " + n.cond, n, items: items(n.block), cnd: 1 }] }); else if (n.type === "jump") push({ t: "jump", n, to: n.target || n.expr }); else if (n.type === "call") push({ t: "call", n, to: n.target || n.expr }); else if (n.type === "return") push({ t: "end", n }); else if (n.type === "label") push({ t: "label", n }); else if (n.type === "pause" || n.type === "callscreen") push({ t: "wait", n }); else if (!/^(pass|define|default|image|transform|screen|style|translate|python|init|initoffset|test)$/.test(n.type) || n.type === "py1") pre.push(n); }
      if (pre.length) out.push({ t: "steps", pre }); return out; };
    return l.type === "menu" ? items([l]) : items(l.block); }
  /* one box per file, and the jumps between them */
  files() { const o = {}; for (const f in this.docs) { const d = this.docs[f]; if (!d.labels.length) continue; let lines = 0, ch = 0; const who = new Set(); R.walk(d.nodes, (n) => { if (n.type === "say") { lines++; if (this.chars[n.who]) who.add(n.who); } if (n.type === "menu") ch += n.items.length; }); o[f] = { file: f, labels: d.labels, lines, choices: ch, who: [...who], out: [], in: [] }; }
    for (const e of this.edges) { const a = e.from && e.from.file, l = this.labels[e.to], b = l && l.file; if (!a || !b || a === b || !o[a] || !o[b]) continue; let x = o[a].out.find((y) => y.file === b); if (!x) { x = { file: b, via: [] }; o[a].out.push(x); o[b].in.push({ file: a }); } let c = e.n; while (c && c.type !== "item") c = c.up; x.via.push(c ? c.caption : e.how === "call" ? "calls " + e.to : e.to); } return o; }
}
S.Story = Story;
root.STORY = S; if (typeof module !== "undefined") module.exports = S;
})(typeof window !== "undefined" ? window : globalThis);
