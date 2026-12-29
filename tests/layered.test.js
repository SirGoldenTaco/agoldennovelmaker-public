/* node tests/layered.test.js : layered pictures, after the examples in Ren'Py's documentation */
const R = require("../web/rpy.js"), Y = require("../web/layered.js"), as = require("assert");
const of = (t, names) => { const d = R.read(t); as.deepStrictEqual(d.errors, []); return Y.read(d.images[0], names); }, pics = (d, want, truth) => Y.show(d, want || [], truth || (() => undefined)).map((l) => l.src ? R.unq(l.src) : l.name);
const A = of(`layeredimage augustina:
    always:
        "augustina_base"
    if glasses == "evil":
        "glasses_evil"
    elif glasses == "normal":
        "glasses_normal"
    else:
        "nose_mark"
    group outfit:
        attribute dress default:
            "augustina_dress"
        attribute uniform
    group face auto:
        attribute neutral default
`, ["augustina_face_happy", "augustina_face_neutral", "augustina_face_a b", "other_face_x"]);
as.deepStrictEqual(pics(A, [], (c) => c === 'glasses == "normal"'), ["augustina_base", "glasses_normal", "augustina_dress", "augustina_face_neutral"]);
as.deepStrictEqual(pics(A, ["happy", "uniform"], () => false), ["augustina_base", "nose_mark", "augustina_outfit_uniform", "augustina_face_happy"]);
as.deepStrictEqual(A.groups.map((g) => g.name + ":" + g.looks), ["outfit:dress,uniform", "face:neutral,happy"]);
as.deepStrictEqual(Y.keep(A, ["happy"], ["uniform", "neutral"]), ["happy", "uniform"]); as.deepStrictEqual(Y.keep(A, [], ["uniform", "happy"], ["uniform"]), ["happy"]);
const B = of("layeredimage eileen:\n    attribute a\n    attribute b default when not a\n    attribute c default when not b\n"); as.deepStrictEqual(pics(B, ["a"]), ["eileen_a"]); as.deepStrictEqual(pics(B), ["eileen_b"]);
const D = of(`layeredimage eileen sitting:
    attribute base default
    group arms variant behind:
        attribute on_hips
        attribute mixed
    attribute table default
    group arms variant infront:
        attribute on_table default
        attribute mixed
`); as.deepStrictEqual(pics(D, ["mixed"]), ["eileen_sitting_base", "eileen_sitting_arms_behind_mixed", "eileen_sitting_table", "eileen_sitting_arms_infront_mixed"]); as.deepStrictEqual(pics(D, ["on_hips"]), ["eileen_sitting_base", "eileen_sitting_arms_behind_on_hips", "eileen_sitting_table"]);
const E = of(`layeredimage eileen:
    attribute base default
    group bottom:
        attribute jeans default
        attribute dress null
    group top:
        attribute shirt default
        attribute dress
`); as.deepStrictEqual(pics(E, ["dress"]), ["eileen_base", "eileen_top_dress"]); as.deepStrictEqual(pics(E), ["eileen_base", "eileen_bottom_jeans", "eileen_top_shirt"]);
const F = of(`layeredimage m:
    image_format "sprites/{image}.png"
    group multiple auto variant x
    group arm prefix left:
        attribute hip default "h" xoffset 10 when (a or b) and c and not (e or f)
        attribute up "u" if_any ["a", "b"] if_not ["f"]
    always "z" at left
    attribute a
    attribute b
    attribute c
    attribute f
`, ["m_x_scar", "m_x_mole"]); as.deepStrictEqual(pics(F, ["a", "c"]), ["sprites/h.png", "sprites/z.png", "sprites/m_a.png", "sprites/m_c.png"]); as.deepStrictEqual(pics(F, ["a", "c", "f"]), ["sprites/z.png", "sprites/m_a.png", "sprites/m_c.png", "sprites/m_f.png"]); as.deepStrictEqual(pics(F, ["left_up", "b"]), ["sprites/u.png", "sprites/z.png", "sprites/m_b.png"]); as.deepStrictEqual(Y.show(F, ["a", "c"], () => 0)[0].props, { xoffset: "10" }); as.strictEqual(Y.show(F, [], () => 0)[0].at, "left"); as.ok(pics(F, ["scar", "mole"]).filter((x) => /m_x/.test(x)).length === 2);
console.log("layered pictures: all good");
