/* The Build page's rules: what Ren'Py does with a project's files, and reading the build.… lines of a script */
"use strict";
const B = require("../web/buildui.js"), R = require("../web/rpy.js"), M = require("../web/media.js"); let n = 0; const eq = (a, b, w) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { console.error("NOT RIGHT: " + w + "\n  got  " + JSON.stringify(a) + "\n  want " + JSON.stringify(b)); process.exitCode = 1; } };
/* patterns */
for (const [s, p, y] of [["game/script.rpy", "game/**.rpy", true], ["game/a/b.rpy", "game/**.rpy", true], ["game/a/b.rpy", "game/*.rpy", false], ["game/b.RPY", "game/*.rpy", true], ["README.txt", "*.txt", true], ["notes/a.txt", "*.txt", false], ["notes/a.txt", "**.txt", true], ["a.txt", "/a.txt", true], ["game/a1.png", "game/a[0-9].png", true], ["game/ax.png", "game/a[0-9].png", false], ["game/a+b.png", "game/a+b.png", true], ["game/aab.png", "game/a+b.png", false], ["notes/", "notes/", true], ["x/Thumbs.db", "**/Thumbs.db", true], ["Thumbs.db", "**/thumbs.db", true], [".git/", ".*", true]]) eq(B.match(s, p), y, s + " by " + p);
/* where files go: the first rule that fits, folders with all that is in them */
const go = (rules, ...f) => B.sort(f.map((rel) => ({ rel, size: 1 })), rules.map(([p, to]) => ({ p, to: to ? to.split(" ") : null }))).map((x) => x.to ? x.to.join(" ") : "-");
eq(go([], "game/script.rpy", "log.txt", "game/saves/a/1.save", "game/cache/bytecode-39.rpyb", ".hidden", "lib/x.dll", "README.html", "renpy/x.py", "android-icon.png"), ["all", "-", "-", "-", "-", "-", "all", "-", "android"], "without rules");
eq(go([["game/**.rpy", ""], ["game/**.rpy", "all"], ["game/images/**", "images"], ["notes/", ""], ["extra/**", ""], ["*.txt", "windows linux"]], "game/a.rpy", "game/images/x/y.png", "notes/deep/x.png", "extra/a.png", "read.txt", "game/a.ogg"), ["-", "images", "-", "-", "windows linux", "all"], "with rules");
/* the lines of a script */
const t = `define build.name = "Demo"
init python:
    # build.classify("not/this", None)
    build.classify("game/**.rpy", None)  # a word
    build.archive("images", "all")
    build.classify(
        "game/images/**",
        "images",
    )
    x = "build.classify('nor this', None)"
init 5:
    $ build.documentation("*.html")
label start:
    "I say build.archive(\\"no\\")"
    $ build.archive("late")
    return
`, l = B.read(R.read(t), t, R); eq(l.map((c) => [c.fn, c.prio, c.args && c.args.list.length]), [["classify", 0, 2], ["archive", 0, 2], ["classify", 0, 2], ["documentation", 5, 1]], "the lines that count"); eq(l[0].text, 'build.classify("game/**.rpy", None)', "exactly the call"); eq(t.slice(l[2].a, l[2].b).startsWith("build.classify(\n") && t[l[2].b - 1], ")", "one over several lines"); eq(l[2].args.list.map((a) => a.val), ['"game/images/**"', '"images"'], "its values");
/* sounds and videos: the bytes */
const w = Buffer.from(M.wav([Float32Array.of(0, 1, -1), Float32Array.of(.5, 2, -2)], 48000)); eq([w.length, w.toString("latin1", 0, 4), w.readUInt16LE(22), w.readUInt32LE(24), w.readInt16LE(48), w.readInt16LE(50), w.readInt16LE(54)], [56, "RIFF", 2, 48000, 32767, 32767, -32768], "a .wav, peaks held");
const o = Buffer.from(M.ogg({ packets: Array.from({ length: 120 }, (_, i) => new Uint8Array(200 + i * 3)), ch: 2, skip: 312, samples: 115000 })); let p = 0, pages = 0, last = 0, seq = []; while (p < o.length) { eq(o.toString("latin1", p, p + 4), "OggS", "page " + pages); const segs = o[p + 26]; let z = 0; for (let i = 0; i < segs; i++) z += o[p + 27 + i]; seq.push(o.readUInt32LE(p + 18)); last = Number(o.readBigUInt64LE(p + 6)); p += 27 + segs + z; pages++; } eq([last, seq, pages > 3], [115312, seq.map((_, i) => i), true], "an .ogg, page after page, with its length at the end");
const E = M.E, c = [Float32Array.from({ length: 10 }, (_, i) => i / 10)], r = (x) => x.map((k) => Array.from(k, (v) => Math.round(v * 10) / 10)); eq(r(E.keep(c, 2, 5)), [[.2, .3, .4]], "keep"); eq(r(E.cut(c, 1, 9)), [[0, .9]], "cut"); eq(r(E.reverse(c, 7, 10)), [[0, .1, .2, .3, .4, .5, .6, .9, .8, .7]], "backwards"); eq(r(E.insert([Float32Array.of(1, 1)], 1, [Float32Array.of(0)])), [[1, 0, 1]], "put in"); eq(r(c), [[0, .1, .2, .3, .4, .5, .6, .7, .8, .9]], "the sound itself stays as it was");
const F = (a) => { const f = M.frame(1280, 720, a); return [f.w, f.h]; }; eq([F({}), F({ turn: 90 }), F({ turn: -90 }), F({ width: 641 }), F({ crop: [.25, 0, .5, 1] })], [[1280, 720], [720, 1280], [720, 1280], [642, 360], [640, 720]], "a video's new size");
eq([M.light({ from: 1, to: 3, fadein: 1, fadeout: .5 }, 1.5), M.light({ from: 1, to: 3, fadeout: .5 }, 2.75), M.light({ from: 0, to: 1 }, .5)], [.5, .5, 1], "fading");
console.log((process.exitCode ? "NOT fine" : "OK") + " " + n);
