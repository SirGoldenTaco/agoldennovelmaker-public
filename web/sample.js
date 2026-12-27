/* A made-up novel, "Harbour Lights", for pictures of the app, the look check and tests. Nothing real, nothing online. */
(function () {
"use strict";
const svg = (b, w, h) => "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' + b + "</svg>"), bg = (sky, sea, land, more) => svg(`<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><rect y="430" width="1280" height="90" fill="${sea}"/><rect y="510" width="1280" height="210" fill="${land}"/>${more}`, 1280, 720);
const man = (coat, hair, mouth, brow, hairShape) => svg(`<path d="M60 640V400q0-110 100-130h40q100 20 100 130v240z" fill="${coat}"/><path d="M150 270h60l-30 70z" fill="#f4efe6"/><rect x="156" y="220" width="48" height="60" fill="#e2b99c"/><ellipse cx="180" cy="160" rx="72" ry="84" fill="#efcdb4"/>${hairShape(hair)}<ellipse cx="153" cy="166" rx="7" ry="10" fill="#2a2a33"/><ellipse cx="207" cy="166" rx="7" ry="10" fill="#2a2a33"/><path d="${brow}" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${mouth}" stroke="#a5584f" stroke-width="5" fill="none" stroke-linecap="round"/>`, 360, 640);
const long = (c) => `<path d="M100 330V150q0-90 80-90t80 90v180q-20 10-30-10V150q-50-10-70-50-10 40-30 50v170q-10 20-30 10z" fill="${c}"/>`, curt = (c) => `<path d="M104 160q-6-100 76-100t76 100q-10-46-40-54-50 20-80 0-26 10-32 54z" fill="${c}"/>`, B = { calm: "M138 140h28M194 140h28", up: "M138 142l28-12M194 130l28 12" }, U = { smile: "M156 200q24 24 48 0", flat: "M160 206h40", sad: "M158 212q22-18 44 0" };
const PIC = { "images/bg harbour.png": bg(["#1f3346", "#c48a63"], "#2d5266", "#4b545c", '<rect x="830" y="200" width="70" height="310" fill="#d7d3c8"/><rect x="820" y="180" width="90" height="30" fill="#a84a3f"/><circle cx="865" cy="165" r="22" fill="#ffe39a"/><path d="M120 470l40 34h200l46-34z" fill="#7c4b36"/><path d="M250 300v170M250 310l90 130h-90z" stroke="#e8e0cf" stroke-width="5" fill="#e8e0cf"/>'), "images/bg pier.png": bg(["#0f1c2e", "#34506b"], "#1d3a4c", "#3b322b", '<path d="M0 520h1280M0 580h1280M0 650h1280" stroke="#2a231e" stroke-width="6"/><rect x="180" y="380" width="26" height="160" fill="#2a231e"/><rect x="1020" y="380" width="26" height="160" fill="#2a231e"/><circle cx="1000" cy="120" r="46" fill="#f2ead2"/>'), "images/bg cafe.png": svg('<rect width="1280" height="720" fill="#5b3b2c"/><rect x="120" y="90" width="420" height="300" fill="#26384a"/><path d="M330 90v300M120 240h420" stroke="#3c261c" stroke-width="12"/><rect y="520" width="1280" height="200" fill="#8a5b3e"/><circle cx="820" cy="140" r="50" fill="#ffd98a"/><path d="M820 0v95" stroke="#2b1a13" stroke-width="6"/><rect x="800" y="440" width="70" height="80" rx="10" fill="#e8e0cf"/>', 1280, 720), "images/mira happy.png": man("#b0647c", "#5a3226", U.smile, B.calm, long), "images/mira worried.png": man("#b0647c", "#5a3226", U.sad, B.up, long), "images/mira calm.png": man("#b0647c", "#5a3226", U.flat, B.calm, long), "images/tomas calm.png": man("#4f7a96", "#2b2f3a", U.flat, B.calm, curt), "images/tomas worried.png": man("#4f7a96", "#2b2f3a", U.sad, B.up, curt), "images/lamp on.png": svg('<circle cx="100" cy="100" r="90" fill="#ffe39a" opacity=".35"/><circle cx="100" cy="100" r="46" fill="#ffe39a"/>', 200, 200), "images/lamp off.png": svg('<circle cx="100" cy="100" r="46" fill="#8b8574"/>', 200, 200) };
const T = {
"script.rpy": `# Harbour Lights
label start:
    scene bg harbour with fade
    play music "audio/waves.ogg" fadein 1.0
    "The evening the last boat left, the lamps came on one by one."
    jump evening
`, "ch1.rpy": `label evening:
    show mira happy at left with dissolve
    mira "Do you hear that? The horn."
    show tomas calm at right with dissolve
    tomas "That was the ferry."
    show mira worried at left, slide_in
    mira "The last boat left without us. So, what now?"
    menu:
        "Walk to the pier":
            $ courage += 1
            jump pier
        "Find somewhere warm" if money > 3:
            jump cafe
`, "ch1-pier.rpy": `label pier:
    scene bg pier with fade
    show mira calm at center with dissolve
    mira "It's quiet out here."
    if courage > 1:
        tomas "You weren't afraid at all."
    else:
        tomas "We could still ask the ferryman."
    mira "Look, a light."
    $ persistent.ending_pier = True
    return
`, "ch1-cafe.rpy": `label cafe:
    scene bg cafe with fade
    show mira happy at left with dissolve
    show tomas calm at right with dissolve
    tomas "Two hot chocolates, please."
    mira "You remembered."
    hide tomas with dissolve
    "He went to look for a table."
    return
`, "characters.rpy": `# Everybody in the story
define mira = Character("Mira", color="#f2a7bd", image="mira")
define tomas = Character("Tomas", color="#8fc3e8", image="tomas")
define ferry = Character("Ferryman", color="#c9b37a")

image lamp glow:
    "lamp off"
    0.6
    "lamp on"
    1.2
    repeat
`, "values.rpy": `default money = 5
default courage = 0
default met_tomas = False
default persistent.ending_pier = False
define gui.text_size = 33
`, "options.rpy": `define config.name = _("Harbour Lights")
define config.version = "1.0.1d"
define config.screen_width = 1280
define config.screen_height = 720
`, "transforms.rpy": `transform slide_in:
    xalign 0.0 alpha 0.0
    easein 0.6 xalign 0.2 alpha 1.0
    linear 0.4 yoffset 0

transform bounce:
    yalign 1.0
    ease 0.4 yoffset -24
    ease 0.4 yoffset 0
    repeat
`, "screens.rpy": `screen main_menu():
    tag menu
    add "bg harbour"
    frame:
        xpos 0 ypos 0 xsize 360 ysize 720
        background "#0c0f13cc"
        vbox:
            xpos 40 ypos 200
            spacing 18
            textbutton _("Start") action Start()
            textbutton _("Load") action ShowMenu("load")
            textbutton _("Preferences") action ShowMenu("preferences")
            textbutton _("Quit") action Quit(confirm=False)
    text "[config.name]" xalign 0.95 yalign 0.08 size 54

screen route_map():
    vbox:
        # every place you have been
        while places:
            text "[places]"
        textbutton _("Back") action Return()

style button_text:
    size 32
    color "#e8e0cf"
`, "tl/jp/ch1.rpy": `# game/ch1.rpy:3
translate jp evening_${"@1"}:

    # mira "Do you hear that? The horn."
    mira "聞こえる？ 汽笛だよ。"

translate jp strings:

    # game/ch1.rpy:9
    old "Walk to the pier"
    new "桟橋へ歩く"
` };
T["tl/jp/ch1.rpy"] = T["tl/jp/ch1.rpy"].replace("@1", RPY.md5('mira "Do you hear that? The horn."\r\n').slice(0, 8));
/* a short sound, made here */
const wav = () => { const n = 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), s = (o, t) => [...t].forEach((c, i) => { b[o + i] = c.charCodeAt(0); }); s(0, "RIFF"); v.setUint32(4, 36 + n, true); s(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, "data"); v.setUint32(40, n, true); for (let i = 0; i < n; i++) b[44 + i] = 128 + 30 * Math.sin(i / 14) * (1 - i / n); let t = ""; b.forEach((c) => { t += String.fromCharCode(c); }); return "data:audio/wav;base64," + btoa(t); };
let mt = 1000; const text = {}, list = () => [...Object.keys(text).map((k) => ({ rel: k, kind: "script", size: text[k].length, mt: 1 })), ...Object.keys(PIC).map((k) => ({ rel: "game/" + k, kind: "image", size: 184320, mt: 1 })), { rel: "game/audio/waves.ogg", kind: "audio", size: 921600, mt: 1 }, { rel: "game/audio/theme.ogg", kind: "audio", size: 2411724, mt: 1 }].sort((a, b) => a.rel.localeCompare(b.rel)); const reset = () => { for (const k in text) delete text[k]; for (const k in T) text["game/" + k] = T[k]; }; reset();
const ST = () => ({ recent: [{ root: "C:\\Users\\You\\Novels\\Harbour Lights", name: "Harbour Lights", ver: "7.3.5", at: Date.now() }, { root: "C:\\Users\\You\\Novels\\Paper Moons", name: "Paper Moons", ver: "8.4.1", at: Date.now() - 3 * 864e5 }], sdk: [{ dir: "C:\\Users\\You\\renpy-7.3.5-sdk", ver: "7.3.5" }], dir: "C:\\Users\\You\\Documents\\Ren'Py projects" });
const proj = () => ({ root: "C:\\Users\\You\\Novels\\Harbour Lights", name: "Harbour Lights", files: list(), src: Object.assign({}, text), ver: { sdk: "7.3.5", made: "7.3.5", game: "" }, sdk: "C:\\Users\\You\\renpy-7.3.5-sdk", sdkFiles: null, set: { label: "demo" } });
window.NMSAMPLE = { auto: !/[?&#]start/.test(location.href), text, reset, url: (rel) => PIC[rel.replace(/^game\//, "")] || (/\.ogg$/.test(rel) ? wav() : "data:,"), call: async (n, a) => { switch (n) { case "state": return ST(); case "bring": return []; case "open": case "pickOpen": case "create": return proj(); case "list": return list().map((f) => Object.assign(f, { mt: 1 })); case "text": return { text: text[a.rel], mt: 1 }; case "write": text[a.rel] = a.text; return { mt: 1 }; case "docs": return { n: 2140, from: "the documentation in your Ren'Py folder", pages: [] }; case "docsFind": return [{ title: "Transitions", page: "transitions", under: "", name: "dissolve", text: "A transition is an effect that is used when the picture on the screen changes.\n```\nshow mira happy with dissolve\n```" }]; case "kept": return []; case "draft": return null; } mt++; return null; } };
})();
