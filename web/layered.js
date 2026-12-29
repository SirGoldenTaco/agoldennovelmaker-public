/* aGoldenNovelMaker: layered pictures (layeredimage) the way Ren'Py's documentation describes them: which looks are on, which
   layers that shows, and the picture's name each one stands for. No drawing here (pics.js does that). */
(function (root) {
"use strict";
const R = root.RPY || require("./rpy.js"), Y = {};
const WORD = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|\[[^\]]*\]|[^\s"'([\]]+(?:\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))?/g;
const words = (t) => t.match(WORD) || [], TWO = new Set("at variant prefix if_any if_all if_not image_format format_function attribute_function offer_screen".split(" ")), isProp = (w) => TWO.has(w) || R.ATLP.has(w);
/* "a and not (b or c)" -> a test on the looks that are on. Gives [test, how many words it took] */
function when(l) {
  let p = 0; const one = () => { const w = l[p++]; if (w === undefined) return () => true; if (w === "not") { const f = one(); return (s) => !f(s); } if (w[0] === "(") return when(words(w.slice(1, -1)))[0]; return (s) => s.has(w); };
  const and = () => { let f = one(); while (l[p] === "and") { p++; const a = f, b = one(); f = (s) => a(s) && b(s); } return f; }, or = () => { let f = and(); while (l[p] === "or") { p++; const a = f, b = and(); f = (s) => a(s) || b(s); } return f; };
  const f = or(); return [f, p];
}
const list = (v) => (v.match(/"[^"]*"|'[^']*'/g) || []).map((x) => x.slice(1, -1));
/* the settings of one line, into o; what is left over is the picture */
function read(t, o) {
  const l = words(t.replace(/:\s*$/, "")); for (let i = 0; i < l.length; i++) { const w = l[i];
    if (w === "when") { const [f, n] = when(l.slice(i + 1)); o.tests.push(f); i += n; } else if (w === "default") o.def = true; else if (w === "null") o.none = true; else if (w === "auto") o.auto = true;
    else if (w === "image" || w === "image:") o.atl = true; else if (isProp(w) && i + 1 < l.length) { const v = l[++i]; if (w === "if_any") { const q = list(v); o.tests.push((s) => q.some((x) => s.has(x))); } else if (w === "if_all") { const q = list(v); o.tests.push((s) => q.every((x) => s.has(x))); } else if (w === "if_not") { const q = list(v); o.tests.push((s) => !q.some((x) => s.has(x))); } else if (w === "variant" || w === "prefix" || w === "at" || w === "image_format") o[w] = R.unq(v); else if (!TWO.has(w)) o.props[w] = v; }
    else if (o.src === null) o.src = w; }
  return o;
}
const fresh = (kind, up) => ({ kind, src: null, tests: up ? up.tests.slice() : [], props: Object.assign({}, up && up.props), variant: up && up.variant, prefix: up && up.prefix, at: up && up.at });
const inside = (n, o) => { for (const c of n.block || []) { const t = c.L.text; if (/^image\s*:/.test(t)) o.atl = c.block; else if (!/^at\s+transform\s*:/.test(t)) read(t, o); } return o; };
/* a layeredimage statement -> { name, layers, groups: [{ name, looks }], format } */
Y.read = function (im, names) {
  const out = { name: im.name.join("_"), layers: [], format: null }, all = {}; let last = null;
  const attr = (n, g, up) => { const m = /^attribute\s+([^\s:]+)([\s\S]*)$/.exec(n.L.text); if (!m) return; const o = inside(n, read(m[2], fresh("look", up))); o.raw = m[1]; o.name = (o.prefix ? o.prefix + "_" : "") + m[1]; o.group = g; out.layers.push(o); };
  for (const n of im.block) { const t = n.L.text; let m;
    if (/^always\b/.test(t)) out.layers.push(inside(n, read(t.slice(6), fresh("always"))));
    else if ((m = /^group\s+([^\s:]+)([\s\S]*)$/.exec(t))) { const many = m[1] === "multiple", g = many ? null : m[1], up = read(m[2], fresh("group")), looks = []; for (const c of n.block) if (!/^attribute\b/.test(c.L.text)) { if (!/^at\s+transform\s*:/.test(c.L.text)) read(c.L.text, up); } for (const c of n.block) if (/^attribute\b/.test(c.L.text)) { attr(c, g, up); looks.push(out.layers[out.layers.length - 1].raw); }
      if (up.auto) { const p = [out.name, g, up.variant].filter(Boolean).join("_") + "_"; for (const k of [...(names || [])].sort()) if (k.startsWith(p) && k.length > p.length && !/\s/.test(k.slice(p.length)) && !looks.includes(k.slice(p.length))) { const o = fresh("look", up); o.raw = k.slice(p.length); o.name = (o.prefix ? o.prefix + "_" : "") + o.raw; o.group = g; o.src = '"' + k + '"'; out.layers.push(o); } } }
    else if (/^attribute\b/.test(t)) attr(n, null);
    else if ((m = /^(if|elif)\s+([\s\S]*?):?\s*$/.exec(t)) || (m = /^(else)()\s*:?\s*$/.exec(t))) { const o = inside(n, fresh("if")); o.cond = m[1] === "else" ? null : m[2]; if (m[1] === "if" || !last) { last = { kind: "ifs", of: [], tests: [], props: {} }; out.layers.push(last); } last.of.push(o); continue; }
    else if (!/^at\s+transform\s*:/.test(t)) { const o = read(t, fresh("own")); if (o.image_format) out.format = o.image_format; }
    last = null; }
  for (const l of out.layers) if (l.kind === "look") { const k = l.group || ""; const g = all[k] = all[k] || { name: l.group, looks: [] }; if (!g.looks.includes(l.name)) g.looks.push(l.name); } out.groups = Object.values(all); return out;
};
/* the looks that don't go with these: the others of every group they are in */
const banned = (d, on) => { const o = new Set(); for (const g of d.groups) if (g.name) for (const x of on) if (g.looks.includes(x)) for (const y of g.looks) if (y !== x) o.add(y); return o; };
/* the looks asked for now, with the ones shown before that still go with them; without: the ones taken away with "-" */
Y.keep = (d, want, before, without) => { const no = banned(d, want), known = new Set(d.groups.flatMap((g) => g.looks)); return [...want, ...before.filter((x) => known.has(x) && !want.includes(x) && !no.has(x) && !(without || []).includes(x))]; };
/* every look that is on: those asked for and the default ones that go with them */
Y.on = (d, want) => { const no = banned(d, want), s = new Set(want); for (const l of d.layers) if (l.kind === "look" && l.def && !no.has(l.name)) s.add(l.name); return s; };
/* the layers that show, from back to front: { src: as written, name: the picture's name when none is written, props, at, atl } . truth(cond): does it hold as the game begins (undefined: can't tell) */
Y.show = (d, want, truth) => { const s = Y.on(d, want), out = []; for (let l of d.layers) { if (l.kind === "ifs") { const can = l.of.map((o) => [o, o.cond === null ? true : truth(o.cond)]), hit = can.find((x) => x[1]) || (can.every((x) => x[1] === undefined) ? can[0] : null); if (!hit) continue; l = hit[0]; } else if (l.kind === "look" ? !s.has(l.name) || l.none : l.kind !== "always") continue; if (!l.tests.every((f) => f(s))) continue; const src = l.src && d.format && /^["']/.test(l.src) ? '"' + d.format.replace(/\{image\}/g, R.unq(l.src)) + '"' : l.src; const made = l.kind === "look" ? [d.name, l.group, l.variant, l.raw].filter(Boolean).join("_") : null; out.push({ src, name: made && d.format ? d.format.replace(/\{image\}/g, made) : made, props: l.props, at: l.at, atl: l.atl }); } return out; };
root.LAYERED = Y; if (typeof module !== "undefined") module.exports = Y;
})(typeof window !== "undefined" ? window : globalThis);
