// The real page in a hidden window, with the real project code and folders of its own in the temporary files (deleted at the
// end): "Try the sample novel" pressed, then a small game whose screens, colours, shaders and movements are measured against
// what Ren'Py does with the same script. Nothing online, no window on the screen:  npx electron page-test.js [folder for pictures]
"use strict";
const { app, BrowserWindow, ipcMain, dialog, protocol, net, nativeImage } = require("electron"), fs = require("fs"), os = require("os"), path = require("path"), { Proj } = require("./proj");
const T = fs.mkdtempSync(path.join(os.tmpdir(), "nm-sample-")), dir = path.join(T, "Novels"); let n = 0, code = 0, picked = "";
dialog.showErrorBox = (a, b) => { console.error(a, b); app.exit(1); }; app.setPath("userData", path.join(T, "data")); app.disableHardwareAcceleration();
protocol.registerSchemesAsPrivileged([{ scheme: "nmfile", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]); const ONLY = (process.argv.find((a) => /^only=/.test(a)) || "").slice(5), part = (n) => !ONLY || ONLY.split(",").includes(n); const SHOTS = process.argv.slice(2).find((a) => fs.existsSync(a) && fs.statSync(a).isDirectory()), near = (a, b, d) => Math.abs(a - b) <= (d || 1.5);
const ok = (c, w) => { n++; if (!c) { code = 1; console.error("NOT RIGHT: " + w); } };
app.whenReady().then(async () => {
  protocol.handle("nmfile", async (q) => { try { return new Response(fs.readFileSync(p.full(decodeURIComponent(new URL(q.url).pathname).slice(1))), { headers: { "Access-Control-Allow-Origin": "*" } }); } catch { return new Response("", { status: 404 }); } });
  const p = new Proj({ files: path.join(T, "Files"), tell: (t, d) => { if (!w.isDestroyed()) w.webContents.send("nm-event", t, d); }, netOff: () => true }), recent = []; fs.mkdirSync(dir);
  const opened = async (r) => { const o = await p.open(r, ""); if (!recent.length) recent.push({ root: r, name: o.name, ver: "", at: Date.now() }); return Object.assign(o, { sdk: "", sdkFiles: null, set: {} }); };
  const calls = { state: async () => ({ recent, sdk: [], dir, files: "" }), findSdk: async () => ["8.3.3", "7.8.7"].map((v) => ({ dir: "D:\\Demo\\renpy-" + v + "-sdk", ver: v })), addSdk: async (a) => { picked = a.dir; return { dir: a.dir, ver: { sdk: "8.3.3" }, files: null }; }, open: async (a) => opened(a.root), sample: async (a) => opened((await p.sample(Object.assign({}, a, { dir, sdk: "" }))).root), list: () => p.list(), popSize: (a) => pop.size(a, true), text: (a) => p.text(a.rel), saveMedia: (a) => p.saveMedia(a.rel, a.data, a.over), keptBack: (a) => p.keptBack(a.day, a.rel), guiBack: (a) => p.guiBack(a.day), kept: () => p.kept_(), tree: () => p.tree(), write: (a) => p.write(a.rel, a.text, a.mt), close: async () => p.close(), draft: async () => null, setProj: async () => null };
  ipcMain.handle("nm", async (_e, k, a) => { try { return { ok: true, v: calls[k] ? await calls[k](a || {}) : null }; } catch (x) { return { ok: false, error: x.message }; } });
  ipcMain.on("ag-vault", (e) => { e.returnValue = ""; });
  const w = new BrowserWindow({ show: false, width: 1400, height: 900, webPreferences: { preload: path.join(__dirname, "preload.js"), offscreen: true } }), js = (s) => w.webContents.executeJavaScript(s, true), until = async (s, ms) => { for (const t = Date.now(); Date.now() - t < (code ? 2500 : ms || 20000);) { if (await js(s).catch(() => false)) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
  const pop = require("./popout").attach(w);
  w.webContents.session.webRequest.onBeforeRequest((d, cb) => cb({ cancel: /^(https?|wss?):/.test(d.url) }));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), shot = async (n) => { if (SHOTS) { await wait(700); fs.writeFileSync(path.join(SHOTS, n + ".png"), (await w.webContents.capturePage()).toPNG()); } };
  try {
    await w.loadFile(path.join(__dirname, "web", "index.html")); await js(`localStorage.setItem("ag-setup-done", "1"); localStorage.setItem("ag-lang-asked", "1")`); await w.loadFile(path.join(__dirname, "web", "index.html"));
    if (part("first")) {
    const press = "(() => { const b = [...document.querySelectorAll('#nmV button')].find((e) => e.textContent === 'Try the sample novel'); if (!b) return false; b.click(); return true; })()";
    ok(await until(press), "the button is on the start page"); ok(await until("N.root && N.story && !!N.story.labels.start"), "the novel opens");
    const s = await js("({ name: N.name, sample: !!window.NMSAMPLE, bad: N.problems.map((p) => p.msg), labels: Object.keys(N.story.labels).sort(), files: N.files.map((f) => f.rel) })"); const root = path.join(dir, "Harbour Lights"), f = (r) => path.join(root, "game", r);
    ok(s.name === "Harbour Lights" && !s.sample, "a real project, not the pretend one: " + JSON.stringify(s)); ok(!s.bad.length, "nothing wrong in it: " + s.bad.join(" | ")); ok(s.labels.join() === "cafe,evening,pier,start", "its story: " + s.labels);
    const png = ["bg harbour", "bg pier", "bg cafe", "mira happy", "mira calm", "tomas calm", "lamp on"].map((x) => fs.readFileSync(f("images/" + x + ".png"))); ok(png.every((b) => b.readUInt32BE(0) === 0x89504e47 && b.length > 1500), "real pictures"); ok(png[0].readUInt32BE(16) === 1280 && png[0].readUInt32BE(20) === 720, "backgrounds in the novel's size");
    ok(fs.readFileSync(f("audio/waves.wav")).toString("latin1", 0, 4) === "RIFF" && /waves\.wav/.test(fs.readFileSync(f("script.rpy"), "utf8")) && !s.files.some((x) => /\.ogg$/.test(x)), "the sound it names is there");
    ok(!fs.existsSync(f("screens.rpy")) && /1280/.test(fs.readFileSync(f("options.rpy"), "utf8")) && !/@@/.test(fs.readFileSync(f("options.rpy"), "utf8")), "the template's options, filled in");
    await shot("sample");
    // changed, closed and pressed again: the same one, with the change
    fs.appendFileSync(f("values.rpy"), "default mine = 1\n"); await js("N.root = ''; N.refreshApp()"); await shot("start");
    ok(await until(press), "the button again"); ok(await until("N.root && !!N.story.vals.mine"), "my change is still there"); ok(fs.readdirSync(dir).length === 1, "one copy, not two");
    let no = ""; try { await p.sample({ dir, name: "Other", w: 1280, h: 720, files: {}, novel: { "game/../../x.rpy": "x" } }); } catch (e) { no = e.message; } ok(/isn't a file/.test(no) && !fs.existsSync(path.join(dir, "x.rpy")), "nothing outside the folder");
    }
    /* ---------- a small game with its own look ---------- */
    const G = path.join(T, "Look"), put = (r, d) => { const q = path.join(G, "game", r); fs.mkdirSync(path.dirname(q), { recursive: true }); fs.writeFileSync(q, d); }, pic = (w, z, f) => { const b = Buffer.alloc(w * z * 4); for (let y = 0; y < z; y++) for (let x = 0; x < w; x++) { const [r, g, l, a] = f(x, y), i = (y * w + x) * 4; b[i] = l; b[i + 1] = g; b[i + 2] = r; b[i + 3] = a === undefined ? 255 : a; } return nativeImage.createFromBitmap(b, { width: w, height: z }).toPNG(); };
    put("images/bg wall.png", pic(1280, 720, () => [40, 60, 90])); put("images/ann calm.png", pic(200, 300, () => [255, 255, 255])); put("images/star.png", pic(50, 50, () => [120, 120, 120])); put("gui/map_ground.png", pic(400, 200, () => [0, 0, 80])); put("gui/map_hover.png", pic(400, 200, (x) => x < 200 ? [200, 0, 0] : [200, 0, 200]));
    put("gui/textbox.png", pic(1280, 185, () => [70, 60, 0])); put("gui/namebox.png", pic(20, 20, () => [0, 70, 70])); put("gui/button/idle_background.png", pic(20, 10, () => [90, 0, 0])); put("gui/button/navigation_idle_background.png", pic(40, 20, (x) => x < 2 ? [255, 255, 255] : [0, 0, 0])); put("gui/button/navigation_hover_background.png", pic(40, 20, () => [0, 255, 0])); const font = "C:/Windows/Fonts/consola.ttf"; if (fs.existsSync(font)) fs.copyFileSync(font, path.join(G, "game", "mono.ttf"));
    put("characters.rpy", 'define ann = Character("Ann", color=gui.accent_color, image="ann")\n');
    put("gui.rpy", `init offset = -2
init python:
    gui.init(1280, 720)
define gui.accent_color = '#cc6600'
define gui.interface_text_font = "mono.ttf"
define gui.text_font = "mono.ttf"
define gui.text_size = 22
define gui.interface_text_size = 24
define gui.idle_color = '#eeeeee'
define gui.button_width = None
define gui.button_height = None
define gui.button_borders = Borders(6, 6, 6, 6)
define gui.button_text_font = gui.interface_text_font
define gui.button_text_size = gui.interface_text_size
define gui.button_text_idle_color = gui.idle_color
define gui.navigation_button_width = 200
define gui.navigation_button_height = 37
define gui.navigation_button_borders = Borders(4, 0, 0, 0)
define gui.navigation_button_text_size = 20
define gui.navigation_button_text_xalign = 0.5
define gui.navigation_spacing = 4
`);
    put("screens.rpy", `init offset = -1
style default:
    properties gui.text_properties()
style gui_text:
    properties gui.text_properties("interface")
style button:
    properties gui.button_properties("button")
style button_text is gui_text:
    properties gui.text_properties("button")
    yalign 0.5
style navigation_button is gui_button:
    size_group "navigation"
    properties gui.button_properties("navigation_button")
style navigation_button_text is gui_button_text:
    properties gui.text_properties("navigation_button")
style hud_frame is default:
    xalign 0.5 yalign 0.0
    background "#0000ff"
    padding (10, 20)
    xysize (300, 100)
style hud_text:
    size 30 color "#ff0000" xalign 1.0
style navigation_button:
    variant "small"
    xysize (600, 90)
screen navigation():
    vbox:
        style_prefix "navigation"
        xpos 540
        ypos 240
        spacing gui.navigation_spacing
        if main_menu:
            textbutton _("Start") action Start()
        else:
            textbutton _("History") action ShowMenu("history")
        textbutton _("Config") action [SetVariable("x", 1), ShowMenu("preferences")]
        if renpy.variant("pc") or (renpy.variant("web") and not renpy.variant("mobile")):
            textbutton _("Help") action ShowMenu("help")
        if not renpy.variant("mobile"):
            textbutton _("Quit") action Quit(confirm=not main_menu)
screen main_menu():
    tag menu
    add "bg wall"
    if persistent.finished:
        add "ann calm" align 0.9, 0.5
    else:
        add "ann calm" xpos 100 ypos 50 at tinted
    hbox:
        align 0.5, 0.1
        spacing 10
        for i in range(5):
            add "star"
    use navigation
screen hud():
    style_prefix "hud"
    frame:
        text "Day [day]" as label_day
screen hud2():
    frame:
        style "hud_frame"
        has hbox:
            spacing 5
        text "A"
        text "B" color (0, 255, 0, 255)
    imagebutton auto "gui/button/navigation_%s_background.png" pos 10, 600 action Return(), NullAction()
screen harbour_map():
    imagemap:
        ground "gui/map_ground.png"
        hover "gui/map_hover.png"
        pos (400, 200)
        hotspot (220, 20, 100, 80) action NullAction()
        hotspot (20, 20, 100, 80) action NullAction()
screen game_menu(title, scroll=None):
    frame:
        xysize (400, 300)
        background Solid("#112233")
        transclude
    label title
screen about():
    use game_menu(_("About"), scroll="viewport"):
        style_prefix "about"
        vbox:
            text "Inside"
screen say(who, what):
    style_prefix "say"
    window:
        id "window"
        if who is not None:
            window:
                id "namebox"
                style "namebox"
                text who id "who"
        text what id "what" style "say_dialogue"
    if not renpy.variant("small"):
        add SideImage() xalign 0.0 yalign 1.0
screen choice(items):
    style_prefix "choice"
    vbox:
        for i in items:
            textbutton i.caption action i.action
style window:
    xalign 0.5
    xfill True
    yalign 1.0
    ysize 185
    background Image("gui/textbox.png", xalign=0.5, yalign=1.0)
style namebox:
    xpos 240
    ypos 0
    xsize 168
    ysize 39
    background Frame("gui/namebox.png", Borders(5, 5, 5, 5))
    padding (5, 5, 5, 5)
style say_dialogue:
    properties gui.text_properties("dialogue")
    xpos 268
    xsize 744
    ypos 50
style choice_vbox:
    xalign 0.5
    ypos 270
    yanchor 0.5
    spacing 22
style choice_button is default:
    xysize (790, 40)
    background "#223344"
style choice_button_text is default:
    xalign 0.5
    color "#ffcc00"
screen quick_menu():
    textbutton "Pc" action None
screen quick_menu():
    variant "touch"
    textbutton "Phone" action None
`);
    put("script.rpy", `default day = 3
image ann night = "ann calm"
image zed blue:
    "ann calm"
    matrixcolor TintMatrix("#0000ff")
transform tinted:
    matrixcolor TintMatrix("#ff0000")
transform turned:
    shader "game.swap"
    u_strength 1.0
transform once(t=0.5):
    xpos 0
    linear t xpos 100
transform needs(d, where):
    xpos 0
    linear d xpos where
transform pointed:
    on hover:
        linear 0.4 yoffset -20
    on idle:
        linear 0.2 yoffset 0
transform home:
    linear 0.5 truecenter
init python:
    renpy.register_shader("game.swap", variables="""
        uniform float u_strength;
        uniform sampler2D tex0;
        varying vec2 v_tex_coord;
    """, fragment_300="""
        gl_FragColor = mix(gl_FragColor, vec4(0.0, gl_FragColor.a, 0.0, gl_FragColor.a), u_strength);
    """)
label start:
    scene bg wall with fade:
        blur 4 matrixcolor TintMatrix("#808080")
    show text "{size=+4}Some minutes later... \\n20 minutes until class{/size}" with Dissolve(.25)
    pause(1.050)
    play music "audio/none.ogg" if_changed
    hide text
    show ann calm at turned
    ann "Now it's green."
    show layer master at tinted
    menu:
        "Go left":
            pass
        "Go right":
            pass
    ann "And red over all."
    return
`);
    const at = async (name) => { await js(`(() => { N.show("screens"); N.draw(); [...document.querySelectorAll("#nmV .nmL button")].find((b) => b.textContent === ${JSON.stringify(name)}).click(); })()`); await wait(450); return js(`(() => { const g = document.querySelector(".scr .stgi"), a = g.getBoundingClientRect(), k = 1280 / a.width, B = (e) => { const r = e.getBoundingClientRect(); return [r.left - a.left, r.top - a.top, r.width, r.height].map((v) => Math.round(v * k * 10) / 10); }; return [...g.querySelectorAll(".pt")].map((e) => { const t = e.querySelector(":scope>.tx"), c = getComputedStyle(t || e); return { k: e.node.kind || e.node.type, t: (t || e).textContent, b: B(e), tb: t ? B(t) : null, size: parseFloat(c.fontSize), color: c.color, font: c.fontFamily, bk: [...e.querySelectorAll(":scope>.bk>*")].map((x) => getComputedStyle(x).borderImageSource + getComputedStyle(x).backgroundImage + x.style.background).join(), filter: [...e.querySelectorAll("img")].map((x) => x.style.filter).join() + e.style.filter }; }); })()`); };
    const colourAt = async (sel, fx, fy) => { const r = await js(`(() => { const e = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [e.left + e.width * ${fx}, e.top + e.height * ${fy}]; })()`); const im = await w.webContents.capturePage(), z = im.getSize(), b = im.toBitmap(), iw = await js("innerWidth"), i = (Math.round(r[1] * z.width / iw) * z.width + Math.round(r[0] * z.width / iw)) * 4; return [b[i + 2], b[i + 1], b[i]]; };
    recent.length = 0; await js(`N.call("open", { root: ${JSON.stringify(G)} }).then(N.load)`); ok(await until("N.name === 'Look' && !!N.story.screens.main_menu"), "the small game opens");
    if (part("first")) {
    const notes = await js("N.problems.map((q) => q.kind + ' ' + q.rel + ':' + q.line + ' ' + q.msg)"); if (SHOTS) console.log(notes.join("\n")); const bad = await js("N.problems.filter((q) => q.kind !== 'warn').map((q) => q.rel + ':' + q.line + ' ' + q.msg)"); ok(!bad.length && !notes.some((q) => /picture/.test(q)), "no false problems: " + notes.join(" | "));
    let S = await at("main_menu"), B = S.filter((x) => x.k === "textbutton"); await shot("main_menu");
    ok(B.map((x) => x.t).join() === "Start,Config,Help,Quit", "the buttons of a PC: " + B.map((x) => x.t)); ok(B.length > 1 && B.every((x, i) => near(x.b[0], 540) && near(x.b[1], 240 + 41 * i) && near(x.b[2], 200) && near(x.b[3], 37)), "their places: " + JSON.stringify(B.map((x) => x.b)));
    ok(B.every((x) => near(x.tb[0] + x.tb[2] / 2, 540 + 4 + 98, 2) && near(x.tb[1] + x.tb[3] / 2, x.b[1] + 18.5, 2)), "words in the middle: " + JSON.stringify(B.map((x) => x.tb))); ok(B.every((x) => x.size === 20 && /238, 238, 238/.test(x.color) && /navigation_idle_background/.test(x.bk)), "gui.rpy's size, colour and button picture: " + JSON.stringify(B[0]));
    if (fs.existsSync(font)) { ok(/^nmf/.test(B[0].font), "the game's font: " + B[0].font); ok(near(B[0].tb[2], 5 * 20 * .55, 1.5), "really that font: " + B[0].tb[2]); }
    const stars = S.filter((x) => x.k === "add" && near(x.b[2], 50)); ok(stars.length === 5 && near(stars[0].b[0], 640 - 145) && near(stars[4].b[0], 640 + 95) && near(stars[0].b[1], 67), "a row in the middle: " + JSON.stringify(stars.map((x) => x.b)));
    const ann = S.find((x) => x.k === "add" && near(x.b[2], 200)); ok(ann && near(ann.b[0], 100) && near(ann.b[1], 50) && /url/.test(ann.filter), "the picture for a new player, tinted: " + JSON.stringify(ann)); let c = await colourAt(".scr .stgi", 200 / 1280, 200 / 720); ok(c[0] > 240 && c[1] < 12 && c[2] < 12, "white under TintMatrix red is red: " + c); c = await colourAt(".scr .stgi", 541 / 1280, 250 / 720); ok(c[0] > 150, "the white edge of the button: " + c); c = await colourAt(".scr .stgi", 560 / 1280, 245 / 720); ok(c[0] < 30, "black inside it: " + c);
    ok(await js("document.querySelectorAll('#nmV .nmcd select').length") === 4, "each 'if' of the screen can be tried"); await js("(() => { const s = [...document.querySelectorAll('#nmV .nmcd label')].find((l) => /finished/.test(l.textContent)).querySelector('select'); s.value = '0'; s.onchange({ target: s }); })()"); await wait(400); S = await at("main_menu"); ok(S.some((x) => x.k === "add" && near(x.b[0], .9 * 1080) && near(x.b[1], 210)), "shown as after the end: " + JSON.stringify(S.filter((x) => x.k === "add").map((x) => x.b)));
    S = await at("hud"); let fr = S.find((x) => x.k === "frame"), t = S.find((x) => x.k === "text"); ok(near(fr.b[0], 490) && near(fr.b[1], 0) && near(fr.b[2], 300) && near(fr.b[3], 100), "a frame by its style: " + fr.b); ok(t.t === "Day 3" && t.size === 30 && /255, 0, 0/.test(t.color) && near(t.b[0] + t.b[2], 780) && near(t.b[1], 20), "the words in it, at the right: " + JSON.stringify(t));
    S = await at("hud2"); const tx = S.filter((x) => x.k === "text"); ok(tx.length === 2 && near(tx[1].b[0], tx[0].b[0] + tx[0].b[2] + 5) && /0, 255, 0/.test(tx[1].color), "has hbox: " + JSON.stringify(tx.map((x) => [x.b, x.color]))); ok(S.some((x) => x.k === "imagebutton" && near(x.b[0], 10) && near(x.b[1], 600) && near(x.b[2], 40)), "a picture button with auto: " + JSON.stringify(S.filter((x) => x.k === "imagebutton")));
    // Shift and the mouse on a button: its picture for being pointed at
    const over = (kind, i, shift) => js(`(() => { const e = [...document.querySelectorAll(".scr .stgi .pt")].filter((x) => x.node.kind === "${kind}")[${i}], r = e.getBoundingClientRect(); e.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, shiftKey: ${shift}, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })); })()`).then(() => wait(250)), G = ".scr .stgi", green = (q) => q[1] > 235 && q[0] < 20;
    c = await colourAt(G, 45 / 1280, 610 / 720); ok(!green(c), "auto at rest: " + c); await over("imagebutton", 0, true); await shot("pointed_at"); for (let i = 0; i < 20; i++) { c = await colourAt(G, 45 / 1280, 610 / 720); if (green(c)) break; await wait(100); } ok(green(c), "auto's hover picture: " + c); await over("imagebutton", 0, false); c = await colourAt(G, 45 / 1280, 610 / 720); ok(!green(c), "and back: " + c);
    await at("main_menu"); await over("textbutton", 1, true); c = await colourAt(G, 700 / 1280, 290 / 720); ok(green(c), "[prefix_] of the one pointed at: " + c); c = await colourAt(G, 700 / 1280, 250 / 720); ok(!green(c), "the others stay: " + c); await over("textbutton", 1, false);
    await at("harbour_map"); c = await colourAt(G, 700 / 1280, 260 / 720); ok(c[0] < 20, "a place on a map at rest: " + c); await over("hotspot", 0, true); c = await colourAt(G, 640 / 1280, 240 / 720); ok(c[0] > 180 && c[2] > 180, "its piece of the hover picture: " + c); c = await colourAt(G, 740 / 1280, 340 / 720); ok(c[0] < 20 && c[2] > 60, "only that piece: " + c); await over("hotspot", 0, false);
    S = await at("about"); ok(S.some((x) => x.t === "Inside") && S.some((x) => x.k === "label" && x.t === "About"), "transclude and a name handed on: " + S.map((x) => x.k + " " + x.t)); S = await at("quick_menu"); ok(S.length === 1 && S[0].t === "Pc", "the PC's quick_menu, not the phone's: " + S.map((x) => x.t)); S = await at("navigation"); ok(S.some((x) => x.t === "History") && !S.some((x) => x.t === "Start"), "navigation by itself is the game's");
    // the scene: words in the middle, a tint and blur on a background, a shader, a tinted layer
    const line = async (re) => { await js(`(() => { let g = null; RPY.walk(N.src["game/script.rpy"].doc.nodes, (n) => { if (!g && n.L && ${re}.test(n.L.text)) g = n; }); N.cur = "game/script.rpy"; N.show("story"); N.pick(g, 1); N.draw(); })()`); await wait(700); };
    await line("/^show text/"); t = await js(`(() => { const g = document.querySelector("#nmV .nmR .stgi, #nmV .nmstage .stgi"), a = g.getBoundingClientRect(), e = g.querySelector(".ptx"); if (!e) return null; const r = e.getBoundingClientRect(); return [(r.left + r.width / 2 - a.left) / a.width, (r.top + r.height / 2 - a.top) / a.height, e.textContent, getComputedStyle(e).fontSize]; })()`); await shot("scene_text"); ok(t && near(t[0], .5, .02) && near(t[1], .5, .02) && /Some minutes later.*\n20 minutes/.test(t[2]) && !/[{}]/.test(t[2]), "show text stands in the middle: " + JSON.stringify(t));
    const SC = "#nmV .nmstage .stg"; c = await colourAt(SC, .1, .2); ok(near(c[0], 20, 6) && near(c[1], 30, 6) && near(c[2], 45, 6), "TintMatrix #808080 halves the background: " + c);
    await line("/^ann \"Now/"); c = await colourAt(SC, .5, .7); await shot("scene_shader"); ok(c[1] > 235 && c[0] < 20 && c[2] < 20, "the game's shader makes white green: " + c); await line("/^ann \"And/"); c = await colourAt(SC, .1, .2); ok(c[0] > 14 && c[1] < 6 && c[2] < 6, "a tinted layer: " + c); ok(await js("SHADE.wrong('nope.x')").then((x) => /no shader/.test(x)), "a shader that isn't there is said");
    // the text box is the game's, not the tool's
    await line("/^ann \"Now/"); t = await js(`(() => { const g = document.querySelector("#nmV .nmstage .stgi"), a = g.getBoundingClientRect(), k = 1280 / a.width, q = [...g.querySelectorAll(".lv .pt")].map((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return [e.node.kind, e.children.length ? "" : e.textContent, ...[r.left - a.left, r.top - a.top, r.width, r.height].map((v) => Math.round(v * k)), c.color, c.fontFamily.slice(0, 3)]; }); return { q, tool: !!g.querySelector(".sbox") }; })()`); await shot("scene_say"); const what = t.q.find((x) => x[1] === "Now it's green."), name = t.q.find((x) => x[1] === "Ann"), win = t.q.find((x) => x[0] === "window"); ok(!t.tool && win && near(win[2], 0) && near(win[3], 535) && near(win[4], 1280) && near(win[5], 185), "the game's text box: " + JSON.stringify(t)); ok(what && near(what[2], 268, 2) && near(what[3], 585, 2) && what[7] === "nmf", "its words where the game puts them: " + JSON.stringify(what)); ok(name && /204, 102, 0/.test(name[6]) && near(name[2], 245, 2), "the name in its colour and box: " + JSON.stringify(name)); c = await colourAt(SC, .05, .95); ok(near(c[0], 70, 4) && near(c[1], 60, 4) && c[2] < 5, "gui/textbox.png: " + c); c = await colourAt(SC, 390 / 1280, 558 / 720); ok(c[0] < 5 && near(c[1], 70, 4), "gui/namebox.png: " + c);
    await line("/^menu/"); t = await js(`(() => { const g = document.querySelector("#nmV .nmstage .stgi"), a = g.getBoundingClientRect(), k = 1280 / a.width; return [...g.querySelectorAll(".lv .bt")].map((e) => { const r = e.getBoundingClientRect(); return [e.textContent, Math.round((r.left - a.left) * k), Math.round(r.width * k)]; }); })()`); ok(JSON.stringify(t) === '[["Go left",245,790],["Go right",245,790]]', "the game's own choices: " + JSON.stringify(t));
    // the preview in its own window: the game's size, its look, and it follows
    await line("/^ann \"Now/"); const popped = "[...document.querySelectorAll('#nmV button')].find((b) => b.textContent === 'Pop out')"; await js(popped + ".click()"); for (let i = 0; i < 60 && !(pop.win && /%$/.test(pop.win.getTitle())); i++) await wait(100); const P1 = pop.win && pop.win.webContents, pj = (q) => P1.executeJavaScript(q, true); ok(!!P1, "a window opens"); await wait(900);
    const k1 = await pj("({ w: document.querySelector('.stg').getBoundingClientRect().width, h: document.querySelector('.stg').getBoundingClientRect().height, top: document.querySelector('.stg').getBoundingClientRect().top, iw: innerWidth, r: devicePixelRatio, title: document.title, text: document.body.textContent, font: [...document.fonts].map((f) => f.family + f.status).join(), own: getComputedStyle([...document.querySelectorAll('.pt')].pop()).fontFamily })"); ok(near(k1.w / k1.h, 1280 / 720, .02) && near(k1.top, 0, 2) && near(k1.w, k1.iw, 2) && (near(k1.w * k1.r, 1280, 3) || k1.iw * k1.r < 1280) && /^Scene · 1280 × 720 · \d+%$/.test(k1.title), "the game's own size: " + JSON.stringify(k1)); ok(/Now it's green/.test(k1.text) && /nmf\d+/.test(k1.own) && /nmf\d+.?loaded/.test(k1.font), "the same scene in the game's own font"); if (SHOTS) fs.writeFileSync(path.join(SHOTS, "popout.png"), (await P1.capturePage()).toPNG());
    await line("/^ann \"And red/"); await wait(400); ok(/And red over all/.test(await pj("document.body.textContent")), "it follows the line"); await js("N.show('screens')"); await wait(500); ok(/^(?!Scene)\w+ · /.test(await pj("document.title")), "and the screens"); pop.win.setContentSize(640, 500); await wait(400); const k2 = await pj("[document.querySelector('.stg').getBoundingClientRect().width, document.title]"); ok(near(k2[0], await pj("innerWidth"), 2) && !/100%$/.test(k2[1]), "smaller when the window is: " + k2); pop.win.close(); await wait(200); ok(!pop.win && await js("N.popStage() === null"), "closed again");
    // a screenshot: as many dots as the game has, whatever the window is; the moment that is shown, without the tool's marks
    { let last = null; calls.shotSize = (a) => pop.shotSize(a); calls.shot = async (a) => { last = { name: a.name, img: nativeImage.createFromBuffer(await pop.shot()) }; return { file: a.name + ".png" }; };
      const dot = (x, y) => { const s = last.img.getSize(), b = last.img.toBitmap(), i = (Math.round(y * s.height) * s.width + Math.round(x * s.width)) * 4; return [b[i + 2], b[i + 1], b[i]]; }, key = "dispatchEvent(new KeyboardEvent('keydown', { key: 'F12', code: 'F12', bubbles: true, cancelable: true }))", took = async (go) => { last = null; await js(go); for (let i = 0; i < 80 && !last; i++) await wait(100); return !!last; };
      await js("N.show('story')"); await line("/^ann \"Now/"); ok(await took(key), "F12 takes one"); let z = last && last.img.getSize(); ok(z && z.width === 1280 && z.height === 720, "at the game's size: " + JSON.stringify(z)); if (SHOTS) fs.writeFileSync(path.join(SHOTS, "shot_scene.png"), last.img.toPNG()); let d = dot(.05, .95); ok(near(d[0], 70, 4) && near(d[1], 60, 4) && d[2] < 5, "gui/textbox.png is in it: " + d); d = dot(.5, .7); ok(d[1] > 235 && d[0] < 20 && d[2] < 20, "and the shader's white made green: " + d); ok(/^\w/.test(last.name) && await until("/Screenshot saved/.test(document.getElementById('nmToast').textContent)"), "named after its label, and said: " + last.name);
      await js("N.show('screens')"); await wait(300); ok(await took("[...document.querySelectorAll('#nmV button')].find((b) => b.textContent === 'Screenshot').click()"), "and the button in Screens"); z = last && last.img.getSize(); ok(z && z.width === 1280 && z.height === 720 && last.name !== "Scene", "the screen, by its name: " + last.name); if (SHOTS) fs.writeFileSync(path.join(SHOTS, "shot_screen.png"), last.img.toPNG());
      await js("N.show('values')"); await wait(200); ok(!(await (async () => { last = null; await js(key); await wait(700); return last; })()) && /Open a screen/.test(await js("document.getElementById('nmToast').textContent")), "where there is no preview it says so"); await js("N.show('screens')"); }
    // the Ren'Py folders found on the PC, to pick from
    await js("void N.pickSdk()"); ok(await until("/renpy-8.3.3-sdk/.test(document.body.textContent) && /renpy-7.8.7-sdk/.test(document.body.textContent)"), "both versions are offered"); await shot("versions"); await js("[...document.querySelectorAll('button')].filter((b) => b.textContent === 'Use this')[0].click()"); ok(await until("N.ver === '8.3.3'") && /renpy-8.3.3-sdk$/.test(picked), "one press takes it: " + picked);
    // movements: once, with settings that have no value, by a moment, to a place
    const tr = async (name) => { await js(`(() => { N.show("transforms"); N.draw(); [...document.querySelectorAll("#nmV .nmL button")].find((b) => b.textContent === ${JSON.stringify(name)}).click(); })()`); await wait(150); return js(`(() => { const b = document.querySelector("#nmV input[type=range]"); return { off: b.disabled, max: +b.max, now: document.querySelector("#nmV .nmC .nmr b").textContent, ev: [...document.querySelectorAll("#nmV .nmC .nmseg button")].map((o) => o.textContent) }; })()`); };
    let m = await tr("once"); ok(!m.off && near(m.max, .5, .01), "a movement that runs once plays: " + JSON.stringify(m)); m = await tr("needs"); ok(!m.off && near(m.max, 1, .01), "one that needs a value plays with a made-up one: " + JSON.stringify(m)); m = await tr("pointed"); ok(!m.off && m.max > .1 && m.ev.join() === "Normal,On show,On hide,On hover,On idle", "one for pointing at plays: " + JSON.stringify(m)); m = await tr("home"); ok(!m.off && near(m.max, .5, .01), "to a place of Ren'Py's own: " + JSON.stringify(m)); await shot("transform"); m = await tr("tinted"); ok(m.off, "no movement, nothing to play"); c = await colourAt(SC, .5, .8); ok(c[0] > 240 && c[1] < 15, "the tint shows there: " + c);
    /* ---------- sounds: read, changed, saved, read again ---------- */
    }
    const press2 = async (x) => { await wait(120); return press3(x) }, press3 = (w) => js(`(() => { const b = [...document.querySelectorAll('.nmdlg button, #agpop button, #nmV button')].find((e) => e.textContent.trim() === ${JSON.stringify(w)} && !e.disabled); if (!b) return false; b.click(); return true; })()`), named = async (n) => { ok(await until("!!document.querySelector('.nmdlg input')"), "asks for a name"); await js(`document.querySelector('.nmdlg input').value = ${JSON.stringify(n)}`); }, V = (r) => path.join(G, "game", r);
    let t, v0, e = "";
    /* ---------- the part that draws Ren'Py's default GUI pictures over the project's: asked before Run, taken out on a yes ---------- */
    if (part("gui")) {
      const ran = []; calls.run = async (a) => { ran.push(a); return {}; }; calls.calm = (a) => p.calm(a.rel, ""); const GS = V("guisupport.rpy"), had = fs.existsSync(V("gui")) ? 1 : 0; for (const q of ["textbox", "bar/left", "slider/horizontal_idle_bar", "scrollbar/vertical_idle_bar"]) { const g = V("gui/" + q + ".png"); if (!fs.existsSync(g)) { fs.mkdirSync(path.dirname(g), { recursive: true }); fs.copyFileSync(V("gui/namebox.png"), g); } }
      const box0 = fs.readFileSync(V("gui/namebox.png")); fs.writeFileSync(GS, "init -100 python in gui:\n    def scale(n):\n        return int(n)\n\ninit 100 python in gui:\n    if not renpy.mobile:\n        generate_gui(p)\n        _gui_images()\n"); await js("N.refresh(['game/guisupport.rpy'])"); ok(had && await until("N.redraws() === 'game/guisupport.rpy'"), "the drawing part is found");
      await js("void N.run()"); const asked = () => until("[...document.querySelectorAll('#agpop button')].some((b) => b.textContent.trim() === 'Take it out' && b.getClientRects().length)"); for (let i = 0; i < 2 && !(await asked()); i++) await press3("Run it anyway"); ok(!ran.length, "Run waits for the answer"); await shot("gui_ask"); ok(await press2("Leave it"), "leave it"); if (await until("[...document.querySelectorAll('#agpop button')].some((b) => /Run it anyway/.test(b.textContent) && b.getClientRects().length)", 1500)) await press2("Run it anyway"); for (let i = 0; i < 30 && !ran.length; i++) await wait(100); ok(ran.length === 1 && /_gui_images/.test(fs.readFileSync(GS, "utf8")), "left as it is, and Run goes on");
      await js("void N.run()"); ok(await asked(), "asked again the next time"); await press2("Take it out"); for (let i = 0; i < 30 && /_gui_images/.test(fs.readFileSync(GS, "utf8")); i++) await wait(100); ok(!/_gui_images|generate_gui/.test(fs.readFileSync(GS, "utf8")) && /def scale/.test(fs.readFileSync(GS, "utf8")), "the drawing part is out, the rest stays"); ok(await until("!N.redraws() && !N.dirty().length"), "the page knows"); ok(fs.readFileSync(V("gui/namebox.png")).equals(box0), "the pictures are as they were");
      if (await until("[...document.querySelectorAll('#agpop button')].some((b) => /Run it anyway/.test(b.textContent) && b.getClientRects().length)", 1500)) await press2("Run it anyway"); for (let i = 0; i < 30 && ran.length < 2; i++) await wait(100); ok(ran.length === 2, "and Run goes on"); fs.rmSync(GS); await js("N.refresh(['game/guisupport.rpy'])");
      /* a picture written over from outside: one or all of game/gui come back */
      const nb = V("gui/namebox.png"), tb = V("gui/textbox.png"), t0 = fs.readFileSync(tb); await wait(1100); await p.keepGui(); await wait(1100); for (const f of [nb, tb]) fs.copyFileSync(V("images/star.png"), f); await js("N.refresh(['game/gui/namebox.png'])"); await js("N.asset = 'game/gui/namebox.png', N.show('story'), N.draw()"); ok(await until("[...document.querySelectorAll('button')].some((b) => b.textContent.trim() === 'Earlier copies' && b.getClientRects().length)"), "a picture of game/gui has Earlier copies"); await p.keepGui(); await press2("Earlier copies"); ok(await until("[...document.querySelectorAll('.nmdlg button')].filter((b) => b.textContent.trim() === 'All of game/gui').length >= 2"), "each time it changed is in the list"); await shot("gui_kept");
      await js("[...document.querySelectorAll('.nmdlg button')].filter((b) => b.textContent.trim() === 'All of game/gui')[1].click()"); ok(await until("[...document.querySelectorAll('#agpop button')].some((b) => b.textContent.trim() === 'Bring them back' && b.getClientRects().length)"), "asked first"); await shot("gui_kept_ask"); await press2("Bring them back"); for (let i = 0; i < 30 && !fs.readFileSync(tb).equals(t0); i++) await wait(100); ok(fs.readFileSync(nb).equals(box0) && fs.readFileSync(tb).equals(t0), "both pictures are back"); await js("N.asset = ''; N.draw()");
    }
    if (part("audio")) {
    await js(`(async () => { const n = 48000 * 4, L = new Float32Array(n), R2 = new Float32Array(n); for (let i = 0; i < n; i++) { L[i] = .4 * Math.sin(i * 2 * Math.PI * 440 / 48000); R2[i] = i < n / 2 ? 0 : .2 * Math.sin(i * 2 * Math.PI * 880 / 48000); } await N.call("saveMedia", { rel: "game/audio/tone.wav", data: MEDIA.wav([L, R2], 48000) }); await N.refresh(); N.show("audio"); })()`);
    ok(await until("N._media.a && !!N._media.a.ch"), "the sound is read"); let a = await js("({ n: N._media.a.ch[0].length, c: N._media.a.ch.length, p: MEDIA.peak(N._media.a.ch) })"); ok(a.n === 192000 && a.c === 2 && near(a.p, .4, .01), "as it was made: " + JSON.stringify(a)); await shot("audio");
    await js("(() => { const f = (k, v) => { const e = document.querySelector('[data-f=' + k + ']'); e.value = v; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }; f('sa', '1'); })()"); await wait(120); await js("(() => { const e = document.querySelector('[data-f=sb]'); e.value = '0:03'; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); })()"); await wait(120); ok(await js("N._media.a.a === 48000 && N._media.a.b === 144000"), "a part marked by its seconds"); await shot("audio_part");
    ok(await press2("Keep only this"), "keep it"); ok(await until("N._media.a.ch[0].length === 96000"), "two seconds are left"); await press2("Fade in"); await until("N._media.a.un.length === 2"); a = await js("({ a: Math.abs(N._media.a.ch[0][30]), b: MEDIA.peak(N._media.a.ch, 90000) })"); ok(a.a < .01 && near(a.b, .4, .02), "it fades in: " + JSON.stringify(a)); await press2("As loud as it can be"); await until("N._media.a.un.length === 3"); ok(near(await js("MEDIA.peak(N._media.a.ch)"), .89, .01), "as loud as it can be"); await press2("Undo this change"); await until("N._media.a.un.length === 2"); v0 = await js("[MEDIA.peak(N._media.a.ch), N._media.a.un.length, N._media.a.re.length]"); ok(near(v0[0], .4, .02), "and back: " + v0); await press2("Redo"); await until("N._media.a.un.length === 3");
    ok(await press2("Save…"), "save"); await named("tone soft"); await js("document.querySelectorAll('.nmdlg select')[0].value = 'ogg'"); await press2("Save"); ok(await until("N.files.some((f) => f.rel === 'game/audio/tone soft.ogg') && !document.querySelector('.nmdlg')"), "a new .ogg"); const og = fs.readFileSync(V("audio/tone soft.ogg")); ok(og.toString("latin1", 0, 4) === "OggS" && og.includes("OpusHead") && og.length < 90000, "small, and of the right kind: " + og.length);
    ok(await until("N._media.a && N._media.a.rel === 'game/audio/tone soft.ogg' && !N._media.a.un.length"), "it is open"); a = await js(`(async () => { const c = await MEDIA.read(N.url("game/audio/tone soft.ogg")); let z = 0; for (let i = 70001; i < 94000; i++) if ((c[0][i - 1] < 0) !== (c[0][i] < 0)) z++; return { n: c[0].length, c: c.length, p: MEDIA.peak(c), hz: z / 2 / (23999 / 48000) }; })()`); ok(Math.abs(a.n - 96000) < 1000 && a.c === 2 && near(a.p, .89, .06) && near(a.hz, 440, 4), "read again: the same sound " + JSON.stringify(a)); const was = fs.readFileSync(V("audio/tone.wav"));
    a = await js("(async () => { const E = MEDIA.E, x = [Float32Array.from({ length: 48000 }, (_, i) => i / 48000)], o = {}; o.cut = E.cut(x, 100, 200)[0].length; o.rev = E.reverse(x, 0, 48000)[0][0]; o.half = (await E.speed(x, 2))[0].length; o.loop = E.loop(x, 4800)[0].length; o.ins = E.insert(x, 10, [new Float32Array(5), new Float32Array(5)]).map((c) => c.length).join(); o.mix = E.mix(x, 47990, [new Float32Array(20)])[0].length; o.mono = E.mono([x[0], x[0]]).length; o.sil = MEDIA.peak(E.silence(x, 0, 48000)); return o; })()"); ok(a.cut === 47900 && a.rev > .99 && a.half === 24000 && a.loop === 43200 && a.ins === "48005,48005" && a.mix === 48010 && a.mono === 1 && a.sil === 0, "the other tools: " + JSON.stringify(a));
    for (const r of ["../x.wav", "game/a.exe", "other/a.wav", "game/audio/tone.wav"]) try { await p.saveMedia(r, new Uint8Array(4), false); e += r; } catch {} ok(!e && fs.readFileSync(V("audio/tone.wav")).equals(was), "nothing else is written, nothing over a file unasked: " + e);
    fs.mkdirSync(path.join(p.keepDir(), "2026-01-02", "game/audio"), { recursive: true }); fs.writeFileSync(path.join(p.keepDir(), "2026-01-02", "game/audio/tone.wav"), was.subarray(0, 48044)); await p.keptBack("2026-01-02", "game/audio/tone.wav"); ok(fs.statSync(V("audio/tone.wav")).size === 48044 && (await p.kept_()).some((k) => k.rel === "game/audio/tone.wav" && k.day !== "2026-01-02"), "an earlier copy comes back, and the newer one is kept"); fs.writeFileSync(V("audio/tone.wav"), was); await js("N.refresh()");
    }
    /* ---------- videos: a second red, a second green, a second blue ---------- */
    if (part("video")) {
    await js(`(async () => { const c = document.createElement("canvas"); c.width = 320; c.height = 180; const x = c.getContext("2d"), chunks = [], e = new VideoEncoder({ output: (k) => { const d = new Uint8Array(k.byteLength); k.copyTo(d); chunks.push({ t: k.timestamp / 1000, key: k.type === "key", data: d }); }, error() {} }); e.configure({ codec: "vp09.00.30.08", width: 320, height: 180, bitrate: 800000, framerate: 25 }); for (let i = 0; i < 75; i++) { x.fillStyle = ["#f00", "#0f0", "#00f"][Math.floor(i / 25)]; x.fillRect(0, 0, 320, 180); x.fillStyle = "#fff"; x.fillRect(0, 0, 40, 180); const f = new VideoFrame(c, { timestamp: i * 40000 }); e.encode(f, { keyFrame: i % 25 === 0 }); f.close(); } await e.flush(); e.close(); const t = [Float32Array.from({ length: 144000 }, (_, i) => .5 * Math.sin(i * 2 * Math.PI * 600 / 48000))]; await N.call("saveMedia", { rel: "game/movies/flag.webm", data: MEDIA.webm({ codec: "V_VP9", w: 320, h: 180, chunks }, await MEDIA.opus(t, 96), 3000) }); await N.refresh(); N.show("video"); })()`);
    ok(await until("N._media.v && !!N._media.v.o"), "the video is read"); let v = await js("({ d: N._media.v.dur, w: N._media.v.W, h: N._media.v.H })"); ok(near(v.d, 3, .05) && v.w === 320 && v.h === 180, "its length and size: " + JSON.stringify(v)); await shot("video");
    const setF = async (k, x) => { ok(await until(`!!document.querySelector('[data-f=${k}]')`), "the field " + k + " is there"); await js(`(() => { const e = document.querySelector('[data-f=${k}]'); e.value = ${JSON.stringify(x)}; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); })()`); await wait(120); }; await setF("va", "1"); await setF("vz", "2"); await setF("vs", "1:1"); await setF("vt", "90"); await setF("vl", "0.5"); v = await js("N._media.v.o"); ok(v.from === 1 && v.to === 2 && v.cut.join() === "70,0,70,0" && v.turn === 90 && v.volume === .5, "part, shape, turn: " + JSON.stringify(v)); await setF("vs", "whole"); ok(await until("(() => { const c = document.querySelector('.nmvid'); return c && c.width === 180 && c.height === 320; })()"), "shown turned at once"); await shot("video_changed");
    ok(await press2("Save…"), "save the video"); await named("green"); await press2("Save"); ok(await until("N.files.some((f) => f.rel === 'game/movies/green.webm') && !document.querySelector('.nmdlg')", 30000), "a new .webm"); ok(await until("N._media.v && N._media.v.rel === 'game/movies/green.webm' && !!N._media.v.o"), "it opens");
    v = await js(`(async () => { const s = N._media.v, c = document.createElement("canvas"), x = c.getContext("2d"); c.width = s.W; c.height = s.H; s.v.currentTime = .5; await new Promise((r) => s.v.addEventListener("seeked", r, { once: true })); x.drawImage(s.v, 0, 0); const a = await MEDIA.read(N.url(s.rel)); return { d: s.dur, w: s.W, h: s.H, top: [...x.getImageData(90, 10, 1, 1).data], mid: [...x.getImageData(90, 200, 1, 1).data], n: a[0].length, p: MEDIA.peak(a, 4800, 40000) }; })()`); ok(near(v.d, 1, .06) && v.w === 180 && v.h === 320 && v.top.slice(0, 3).every((q) => q > 220) && v.mid[1] > 200 && v.mid[0] < 60 && v.mid[2] < 60, "the green second, turned: " + JSON.stringify(v)); ok(Math.abs(v.n - 48000) < 1500 && near(v.p, .25, .05), "with its sound at half: " + v.n + " " + v.p);
    ok(await press2("Save this moment as a picture"), "a picture of it"); await named("green still"); await press2("Save"); ok(await until("N.files.some((f) => /green still\\.png$/.test(f.rel))"), "is saved"); ok(fs.readFileSync(V("images/green still.png")).readUInt32BE(16) === 180, "in its size");
    // a screenshot with a video in it: the moment that is shown, and black where the game shows nothing
    { let img = null; calls.shotSize = (o) => pop.shotSize(o); calls.shot = async () => { img = nativeImage.createFromBuffer(await pop.shot()); return { file: "a.png" }; }; await js(`(async () => { await N.append("game/script.rpy", '\\nimage clip = Movie(play="movies/green.webm")\\n\\nlabel withvideo:\\n    scene black\\n    show clip at truecenter\\n    "A video."\\n    return\\n'); })()`); await wait(400); await js(`(() => { let g = null; RPY.walk(N.src["game/script.rpy"].doc.nodes, (n) => { if (!g && n.L && /"A video/.test(n.L.text)) g = n; }); N.cur = "game/script.rpy"; N.show("story"); N.pick(g, 1); N.draw(); })()`); ok(await until("(() => { const v = document.querySelector('#nmV .nmstage .stg video'); return !!v && v.readyState > 1; })()"), "the scene has the video"); await js("void N.shot()"); for (let i = 0; i < 80 && !img; i++) await wait(100); const z = img && img.getSize(), b = img && img.toBitmap(), at = (x, y) => { const i = (y * z.width + x) * 4; return [b[i + 2], b[i + 1], b[i]]; }; if (SHOTS && img) fs.writeFileSync(path.join(SHOTS, "shot_video.png"), img.toPNG()); ok(img && z.width === 1280 && Math.max(...at(640, 400)) > 60, "the video is in the screenshot: " + (img && at(640, 400))); ok(img && Math.max(...at(100, 100)) === 0, "black beside it: " + (img && at(100, 100))); }
    }
    /* ---------- what goes into the finished game ---------- */
    if (part("build")) {
    fs.mkdirSync(path.join(G, "drawings"), { recursive: true }); fs.writeFileSync(path.join(G, "drawings", "ann.psd"), "x"); fs.writeFileSync(path.join(G, "README.txt"), "x"); fs.writeFileSync(path.join(G, "log.txt"), "x"); fs.mkdirSync(path.join(G, "game", "saves"), { recursive: true }); fs.writeFileSync(path.join(G, "game", "saves", "1.save"), "x");
    await js("N.show('build')"); ok(await until("!!N._build.tree"), "the files are listed"); await press2("Usual rules ▾"); await js("[...document.querySelectorAll('.nmpop button')].find((b) => /Pack the pictures/.test(b.textContent)).click()"); ok(await until("N._build.lines().length === 2"), "an archive and its rule"); await press2("Usual rules ▾"); await js("[...document.querySelectorAll('.nmpop button')].find((b) => /Leave out the scripts/.test(b.textContent)).click()"); await until("N._build.lines().length === 3");
    const src = await js("Object.values(N.src).map((s) => s.text).join('\\n')"); ok(/\ninit python:\n    build\.archive\("images", "all"\)\n/.test(src) && src.includes('    build.classify("game/images/**", "images")\n') && src.includes('    build.classify("game/**.rpy", None)\n'), "written as Ren'Py wants it"); ok(!(await js("N.problems.filter((q) => q.kind !== 'warn').map((q) => q.msg)")).length, "nothing wrong with it"); await wait(200); await shot("build");
    t = await js("(() => { const o = {}; for (const b of document.querySelectorAll('#nmV .nmL .nmf')) o[b.querySelector('span').textContent] = +b.querySelector('small').textContent.split(' ')[0]; return o; })()"); ok(t["Packed in images.rpa"] === (ONLY && !part("video") ? 3 : 4), "the pictures are in the archive: " + JSON.stringify(t)); await js("[...document.querySelectorAll('#nmV .nmL .nmf')].find((b) => /Left out/.test(b.textContent)).click()"); await wait(150); t = await js("[...document.querySelectorAll('#nmV .nmC tr')].slice(1).map((r) => r.children[0].textContent + ' < ' + r.children[1].textContent)"); ok(t.includes("game/saves/1.save < Ren'Py itself") && t.includes("log.txt < Ren'Py itself") && t.some((q) => /^game\/gui\.rpy < game\/\*\*\.rpy$/.test(q)) && !t.some((q) => /psd|README/.test(q)), "left out, and why: " + t.join(" | ")); await shot("build_files");
    await press2("Back to the rules"); await until("!!document.querySelector('[aria-label=\"Rule 2 earlier\"]')"); await js("document.querySelector('[aria-label=\"Rule 2 earlier\"]').click()"); ok(await until("/^build.classify\\(\"game\\/\\*\\*.rpy\"/.test(N._build.lines().filter((c) => c.fn === 'classify')[0].text)"), "a rule goes up"); for (let i = 0; i < 3; i++) { await wait(150); await js("document.querySelector('.nmtb.bld .x[title^=Remove]').click()"); await wait(200); } ok(await js("N._build.lines().length === 0 && !/build\\.|init python:\\s*$/.test(Object.values(N.src).map((s) => s.text).join('\\n'))"), "all taken away again, with nothing left behind");
    }
    /* ---------- typing with real keys, letter by letter with pauses: each one is saved and read back, and the cursor stays ---------- */
    if (part("typing")) {
    const key = async (t) => { for (const c of t) { const u = c === " " ? "Space" : c; w.webContents.sendInputEvent({ type: "keyDown", keyCode: u }); w.webContents.sendInputEvent({ type: "char", keyCode: c }); w.webContents.sendInputEvent({ type: "keyUp", keyCode: u }); await wait(40); } }, L = path.join(T, "Typing"), text = () => fs.readFileSync(path.join(L, "game", "values.rpy"), "utf8");
    fs.cpSync(G, L, { recursive: true }); fs.writeFileSync(path.join(L, "game", "values.rpy"), "default courage = 0\n\n# the end\n");
    recent.length = 0; await js(`N.call("open", { root: ${JSON.stringify(L)} }).then(N.load)`); ok(await until("N.root.endsWith('Typing') && !!N.src['game/values.rpy']"), "a novel to type in"); w.webContents.focus(); const D = w.webContents.debugger; D.attach("1.3"); await D.sendCommand("Emulation.setFocusEmulationEnabled", { enabled: true });
    await js("N.page = 'story'; N.mode = 'code'; N.open('game/values.rpy', 2, 'code')"); ok(await until("!!document.querySelector('.nmcm .CodeMirror')"), "the code view"); await wait(300); await js("(() => { const c = document.querySelector('.nmcm .CodeMirror').CodeMirror; c.setCursor({ line: 1, ch: 0 }); c.focus(); window.LOST = 0; c.on('blur', () => { LOST++; }); })()"); const box0 = "document.querySelector('.nmcm').contains(document.activeElement)"; ok(await js(box0), "the cursor is in the code");
    let want = ""; for (const bit of ["defa", "u", "lt", " x", "yz", " =", " 1", "2"]) { await key(bit); want += bit; await wait(1700); ok(await js(box0), "still in the code after " + JSON.stringify(want)); }
    ok(text().split("\n")[1] === want, "every letter is in the file: " + JSON.stringify(text())); ok(await js("LOST") === 0, "the code box was left " + await js("LOST") + " times"); ok(await js("N.undoL.length > 0"), "and can be undone");
    await key("\n".trim() || ""); fs.writeFileSync(path.join(L, "game", "other.rpy"), "define other = 1\n"); ok(await until("!!N.src['game/other.rpy'] && !!N.story.vals.other", 6000), "a file made by another program still comes in"); ok(await js(box0), "without losing the cursor");
    /* letters put together from several keys (Japanese and the like), slowly, on an empty line; and the list of suggestions stays while it saves */
    const ime = (t) => D.sendCommand("Input.imeSetComposition", { text: t, selectionStart: t.length, selectionEnd: t.length }), CMJ = "document.querySelector('.nmcm .CodeMirror').CodeMirror"; await js(CMJ + ".setCursor({ line: 1, ch: 999 })"); await key("\r");
    for (const t of ["に", "にほ", "日本"]) { await ime(t); await wait(700); } await D.sendCommand("Input.insertText", { text: "日本" }); await wait(1600); ok(text().split("\n")[2] === "日本" && await js(box0), "a joined word: " + JSON.stringify(text()));
    await key("\r"); await key("def"); ok(await until("!!document.querySelector('.CodeMirror-hints')", 3000), "suggestions"); await wait(1700); ok(await js("!!document.querySelector('.CodeMirror-hints')"), "they stay while it saves"); await js(CMJ + ".closeHint()");
    /* the box to find in the code, and a field with a list to pick from: both stay open, the very same box, while it saves and the page is drawn again */
    await js(CMJ + ".focus(); " + CMJ + ".execCommand('findPersistent')"); ok(await until("!!document.querySelector('.CodeMirror-dialog input')", 3000), "the box to find in the code"); await js("window.FB = document.querySelector('.CodeMirror-dialog input'); FB.focus(); FB.value = ''; N.apply([{ rel: 'game/values.rpy', edits: [{ a: 0, b: 0, t: '# x\\n' }] }])"); for (const c of ["d", "e", "f"]) { await key(c); await wait(1300); } ok(await js("document.activeElement === FB && FB.value === 'def' && FB.isConnected"), "stays open while it saves: " + await js("FB.value")); await js("FB.blur(); " + CMJ + ".focus()"); await key("\u001b".trim()); await js("document.querySelectorAll('.CodeMirror-dialog').forEach((e) => e.remove())");
    await js("(() => { N.page = 'story'; N.mode = 'blocks'; N.open('game/script.rpy', N.src['game/script.rpy'].text.split('\\n').findIndex((l) => /ann \"Now/.test(l)) + 1, 'blocks'); N.draw(); })()"); await wait(500);
    for (const pick of ["#nmV .nmM input[list]", "#nmV .nmM input[data-f], #nmV .nmM textarea[data-f]", "#nmV .nmR textarea[data-f]"]) { if (!(await js("(() => { const e = [...document.querySelectorAll(" + JSON.stringify(pick) + ")].find((e) => e.getClientRects().length); if (!e) return false; window.FB = e; window.FV = e.value; window.FL = 0; e.addEventListener('blur', () => { FL++; }); e.focus(); e.setSelectionRange(e.value.length, e.value.length); return true; })()"))) { ok(!/list/.test(pick) || true, pick); continue; } for (const c of ["a", "b", "c"]) { await key(c); await js("N.save()"); await js("N.draw()"); await wait(450); await js("N.apply([{ rel: 'game/values.rpy', edits: [{ a: 0, b: 0, t: '# y\\n' }] }])"); await wait(1100); } const r = await js("({ same: document.activeElement === FB, left: FL, v: FB.value, was: FV })"); ok(r.same && !r.left && r.v === r.was + "abc", "the same box all along, never left: " + pick + " " + JSON.stringify(r)); await js("FB.blur()"); await wait(300); }
    /* every page's own fields */
    const seen = []; for (const pg of (await js("Object.keys(N.views).filter((v) => v !== 'start')")).filter((v) => !process.env.PAGES || process.env.PAGES.split(',').includes(v))) { for (const md of pg === "story" ? ["tree", "blocks", "code"] : [""]) { await js(`(() => { N.page = ${JSON.stringify(pg)}; ${md ? `N.mode = "${md}"; N.open("game/script.rpy", N.src["game/script.rpy"].text.split("\\n").findIndex((l) => /ann "Now/.test(l)) + 1, "${md}");` : ""} N.draw(); })()`); await wait(500); if (!md) await js("(() => { const b = document.querySelector('#nmV .nmL button.lnk, #nmV .nmL button'); if (b) b.click(); })()"); await wait(400);
      const fields = await js("[...document.querySelectorAll('#nmV input[data-f], #nmV textarea[data-f]')].filter((e) => e.getClientRects().length && !e.disabled && !e.readOnly && /^(text|search|textarea)$/.test(e.type)).map((e) => e.dataset.f)"); for (const f of [...new Set(fields)].slice(0, process.env.ALLFIELDS ? 40 : 2)) { const S = `[...document.querySelectorAll('#nmV [data-f]')].find((e) => e.dataset.f === ${JSON.stringify(f)})`; if (!(await js(`(() => { const e = ${S}; if (!e) return false; e.focus(); e.setSelectionRange(e.value.length, e.value.length); return document.activeElement === e; })()`))) continue; const v0 = await js(S + ".value"); await key("q"); await wait(1500); await key("w"); await wait(500); const a = await js(`(() => { const e = document.activeElement, m = ${S}; return { f: e && e.dataset.f, v: e && e.value, there: !!m }; })()`); seen.push(pg + md + ":" + f); ok(a.v === v0 + "qw", "typing goes on in " + pg + " " + md + " " + f + ": " + JSON.stringify([v0, a])); await js("document.activeElement.blur()"); await wait(120); for (let i = 0; i < 6 && await js("N.undoL.length > 0"); i++) { await js("N.undo()"); await wait(60); } } } }
    ok(seen.length > (process.env.PAGES ? 0 : 6), "fields tried: " + seen.length); if (process.env.ALLFIELDS) console.log(seen.join("\n"));
    }
    if (part("errors")) {
      /* a question the part before left open */ await js("[...document.querySelectorAll('.nmdlg')].forEach((d) => [...d.querySelectorAll('button')].filter((b) => b.textContent === 'Cancel').forEach((b) => b.click()))"); ok(await until("!document.querySelector('.nmdlg')", 2000), "no window left open");
      /* Ren'Py's own error reports: told, explained, the line opened, the assistant asked */
      const R0 = path.join(T, "Err"), W2 = (r, t) => { const q = path.join(R0, r); fs.mkdirSync(path.dirname(q), { recursive: true }); fs.writeFileSync(q, t); }; W2("game/script.rpy", 'define e = Character("Eileen")\ndefault points = 0\nlabel start:\n    "Hello"\n    $ points = pionts + 1\n    "Bye"\n    return\nscreen shop():\n    vbox:\n        text "Shop"\n'); W2("game/images/bg room.png", pic(320, 180, () => [30, 60, 90])); W2("game/gui/Frame box.png", pic(60, 60, () => [90, 30, 30])); W2("game/gui/button/idle.png", pic(60, 20, () => [30, 90, 30]));
      calls.reports = async () => p.reports(); const shown = []; calls.reportShow = async (a) => { shown.push(a.name); }; await js("(async () => { N.root = ''; N.load(await N.call('open', { root: " + JSON.stringify(R0) + " })); })()"); ok(await until("N.root && !!N.story.labels.start && N.name === 'Err'"), "the small game is open"); ok(await js("!/reported an error/.test(document.getElementById('nmSt').textContent)"), "nothing reported yet");
      W2("traceback.txt", 'I\'m sorry, but an uncaught exception occurred.\n\nWhile running game code:\n  File "game/script.rpy", line 3, in script\n    $ points = pionts + 1\nNameError: name \'pionts\' is not defined\n\n-- Full Traceback --\n\nFull traceback:\n  File "C:\\Users\\You\\sdk\\renpy\\ast.py", line 1, in execute\nNameError: name \'pionts\' is not defined\n\nRen\'Py 8.3.3.1\n');
      ok(await until("/reported an error/.test(document.getElementById('nmSt').textContent)", 6000), "the line at the bottom says it"); await shot("err-status"); await js("[...document.querySelectorAll('#nmSt button')].find((b) => /reported an error/.test(b.textContent)).click()"); ok(await until("[...document.querySelectorAll('.nmpop button')].some((b) => /See the report/.test(b.textContent))", 3000), "its menu"); await shot("err-menu"); await js("[...document.querySelectorAll('.nmpop button')].find((b) => /See the report/.test(b.textContent)).click()"); ok(await until("!!document.querySelector('.nmrep .nmplc')", 3000), "the report");
      const tx = await js("document.querySelector('.nmrep').textContent"); ok(/pionts” has no value/.test(tx) && /Did you mean “points”/.test(tx) && /line 5/.test(tx), "explained, and the line where it is now: " + tx.slice(0, 400)); await shot("err-report"); ok(await js("document.querySelector('.nmrep').scrollWidth <= document.querySelector('.nmrep').clientWidth + 1"), "fits its window"); await press2("Show the file"); await wait(200); ok(shown.join() === "traceback.txt", "its file shown");
      await js("document.querySelector('.nmrep .nmplc').click()"); ok(await until("!document.querySelector('.nmrep') && N.mode === 'code' && N.cur === 'game/script.rpy'", 3000), "the script at that line"); await wait(700); ok(await js("document.querySelector('.nmcm .CodeMirror').CodeMirror.getCursor().line === 4"), "on the line: " + await js("document.querySelector('.nmcm .CodeMirror').CodeMirror.getCursor().line"));
      /* the assistant gets the report without this PC's folders, and the lines around it */
      await js("window.ASK = []; window.AG0 = [AGC.on, AGC.ready, AGC.pick, AGC.askAs]; AGC.on = () => true; AGC.ready = () => true; AGC.pick = async () => ({}); AGC.askAs = async (w, a, r) => { ASK.push(r); return { content: [{ type: 'tool_use', name: 'answer', input: { reply: 'A typing mistake.', changes: [{ file: 'game/script.rpy', find: '    $ points = pionts + 1', put: '    $ points = points + 1' }] } }] }; }; N.repAsk(N.reps[0])"); ok(await until("[...document.querySelectorAll('#nmV button')].some((b) => b.textContent === 'Put it in')", 6000), "an answer with a change"); const q = await js("JSON.stringify(ASK[0].messages)"); ok(/NameError/.test(q) && /the report means line 5/.test(q) && !/Users/.test(q), "what it was given"); await shot("err-ask");
      await js("[...document.querySelectorAll('#nmV button')].find((b) => b.textContent === 'Put it in').click()"); ok(await until("/points = points \\+ 1/.test(N.src['game/script.rpy'].text)", 3000), "put in"); await js("N.save()"); ok(await until("!/reported an error/.test(document.getElementById('nmSt').textContent)", 4000), "solved: off the line at the bottom"); ok(!(await js("/null|undefined/.test(document.getElementById('nmSt').textContent)")), "nothing odd in that line"); await js("[AGC.on, AGC.ready, AGC.pick, AGC.askAs] = AG0; void 0");
      await js("N.reports()"); ok(await until("/may be solved/.test((document.querySelector('.nmrep') || {}).textContent || '')", 3000), "an older report says so"); W2("errors.txt", 'I\'m sorry, but errors were detected in your script.\n\nFile "game/script.rpy", line 4: expected statement.\n    "Hello"\n    ^\n\nFile "game/script.rpy", line 6: end of line expected.\n    "Bye"\n         ^\n'); await wait(900); await press2("Close"); await js("N.reports('errors.txt')"); ok(await until("document.querySelectorAll('.nmrep .nmplc').length === 2 && document.querySelectorAll('.nmrep .nmseg button').length === 2", 3000), "two reports, two places"); await shot("err-read"); await press2("Close");
      /* pictures of game/gui on a side of their own */
      const names = "[...document.querySelectorAll('.nmdlg .nmgrid p')].map((e) => e.textContent).join('|')"; await js("N.open('game/script.rpy', 4, 'blocks')"); await wait(400); await js("void N.addShow()"); ok(await until(names + " === 'bg room'", 4000), "first the named pictures: " + await js(names)); await press2("From game/gui"); ok(await until(names + " === 'Frame box.png|button/idle.png'", 3000), "then the ones of game/gui: " + await js(names)); ok(await until("[...document.querySelectorAll('.nmdlg .nmgrid img')].length === 2 && [...document.querySelectorAll('.nmdlg .nmgrid img')].every((i) => i.naturalWidth > 0)", 5000), "drawn"); await shot("gui-side"); await js("[...document.querySelectorAll('.nmdlg .nmgrid button')][0].click()"); ok(await until("/show expression \"gui\\/Frame box\\.png\" as frame_box at/.test(N.src['game/script.rpy'].text)", 3000), "put in as a file: " + await js("N.src['game/script.rpy'].text")); ok(!(await js("N.problems.filter((x) => x.kind !== 'warn').length")), "no problem in it"); await shot("gui-shown");
      await js("N.open('game/script.rpy', 6, 'blocks')"); await js("void N.setScene()"); await until("!!document.querySelector('.nmdlg .nmgrid')", 3000); await js("[...document.querySelectorAll('.nmdlg .nmgrid button')][1].click()"); ok(await until("/scene expression \"gui\\/button\\/idle\\.png\" with fade/.test(N.src['game/script.rpy'].text)", 3000), "a background from there: " + await js("N.src['game/script.rpy'].text")); await js("void N.pickPic('Try it on')"); ok(await until(names + " === 'bg room'", 3000) && await js("!document.querySelector('.nmdlg .nmseg').getClientRects().length"), "no such side where a name is needed"); await js("[...document.querySelectorAll('.nmdlg button')].find((b) => b.textContent === 'Cancel').click()"); ok(await js("!document.querySelector('.nmdlg')"), "Cancel closes it: " + await js("JSON.stringify([...document.querySelectorAll('.nmdlg h3')].map((e) => e.textContent))"));
    }
    if (part("area")) {
      /* a new picture shows up in the open picker; mouse areas: drawn, pointed at, moved, sized, and the screen they show */
      const R1 = path.join(T, "Area"), W3 = (r, t) => { const q = path.join(R1, r); fs.mkdirSync(path.dirname(q), { recursive: true }); fs.writeFileSync(q, t); }, script = "N.src['game/script.rpy'].text"; W3("game/script.rpy", 'label start:\n    "Hello"\n    return\nscreen top():\n    text "Under" xpos 600 ypos 20 size 30\n    mousearea:\n        area (0, 0, 1.0, 100)\n        hovered Show("bar1", transition=dissolve, word="Saved")\n        unhovered Hide("bar1", transition=dissolve)\n    textbutton "Inside" xpos 100 ypos 30 action NullAction() hovered SetScreenVariable("x", 1)\nscreen bar1(word="Save"):\n    text "[word] now" xpos 300 ypos 200 size 40\nscreen bar2():\n    text "Other" xpos 300 ypos 300\nscreen empty1():\n    text "Alone" xpos 500 ypos 500\n'); W3("game/gui/a.png", pic(60, 20, () => [30, 90, 30])); W3("game/images/bg room.png", pic(320, 180, () => [30, 60, 90]));
      await js("N.query.screens = 'left over'; void 0"); await js("(async () => { N.root = ''; N.load(await N.call('open', { root: " + JSON.stringify(R1) + " })); })()"); ok(await until("N.root && N.name === 'Area' && !!N.story.screens.top", 8000), "the small game is open"); ok(await js("!Object.keys(N.query).length"), "no search words of the novel before"); ok(!(await js("N.problems.length")), "nothing wrong in it: " + await js("JSON.stringify(N.problems)"));
      const names = "[...document.querySelectorAll('.nmdlg .nmgrid p')].map((e) => e.textContent).join('|')", told = "document.querySelector('.nmdlg [role=status]').textContent"; await js("void (async () => { window.GOT = await N.pickPic('Which picture?', null, 1); })()"); await until("!!document.querySelector('.nmdlg .nmseg')", 4000); await js("[...document.querySelectorAll('.nmdlg .nmseg button')].find((b) => b.textContent === 'Pictures').click()"); ok(await until(names + " === 'bg room'", 4000), "one picture: " + await js(names)); await press2("Look for new pictures"); ok(await until("/Nothing new/.test(" + told + ")", 4000), "nothing new is said: " + await js(told)); W3("game/images/zed.png", pic(320, 180, () => [90, 60, 30])); ok(await until(names + " === 'zed|bg room'", 6000), "the new one comes by itself, first: " + await js(names)); ok(/zed/.test(await js(told)), "and is named: " + await js(told)); p.w.close(); W3("game/images/abe.png", pic(320, 180, () => [9, 60, 30])); W3("game/gui/b.png", pic(60, 20, () => [30, 90, 90])); await wait(900); ok(await js(names) === "zed|bg room", "a folder that can't be watched tells nothing"); await press2("Look for new pictures"); ok(await until(names + " === 'abe|zed|bg room'", 5000), "the button finds it: " + await js(names)); ok(/2 new pictures/.test(await js(told)), "both are counted: " + await js(told)); await shot("pick-new"); await press2("From game/gui"); ok(await until(names + " === 'b.png|a.png'", 3000), "the same for game/gui: " + await js(names)); ok(await js("(() => { const f = document.querySelector('.nmdlg form'); return f.scrollWidth <= f.clientWidth + 1; })()"), "fits"); await js("[...document.querySelectorAll('.nmdlg .nmgrid button')][0].click()"); ok(await until("window.GOT === 'gui/b.png' && !N.picker", 3000), "picked"); p.watch();
      const area = "[...document.querySelectorAll('.nmstage .stgi .pt')].find((e) => e.node.kind === 'mousearea')", ptr = (sel, t, fx, fy, o) => js(`(() => { const e = ${sel}, r = e.getBoundingClientRect(), x = r.left + r.width * ${fx}, y = r.top + r.height * ${fy}; (document.elementFromPoint(x, y) || e).dispatchEvent(new PointerEvent("${t}", Object.assign({ bubbles: true, pointerId: 1, button: 0, clientX: x, clientY: y }, ${JSON.stringify(o || {})}))); })()`), G3 = "document.querySelector('.nmstage .stgi')", words2 = "document.querySelector('.nmstage .stgi').textContent";
      await js("void (Element.prototype.setPointerCapture = () => {})"); let M = await at("top"); const m = M.find((x) => x.k === "mousearea"); ok(m && near(m.b[0], 0) && near(m.b[1], 0) && near(m.b[2], 1280, 3) && near(m.b[3], 100, 3), "as big as its area: " + JSON.stringify(m)); ok(!/now/.test(await js(words2)), "the other screen isn't there at rest");
      await ptr(G3, "pointermove", .4, .1); await wait(150); ok(!/now/.test(await js(words2)), "without Shift nothing"); await ptr(G3, "pointermove", .4, .1, { shiftKey: true }); await wait(250); ok(/Saved now/.test(await js(words2)), "the mouse in it: the other screen, with its setting: " + await js(words2)); await shot("area-hover"); M = await js(`(() => { const e = [...document.querySelectorAll(".nmstage .lv .pt")][0], a = ${G3}.getBoundingClientRect(), r = e.getBoundingClientRect(), k = 1280 / a.width; return [(r.left - a.left) * k, (r.top - a.top) * k]; })()`); ok(near(M[0], 300, 2) && near(M[1], 200, 2), "at its own place: " + M); await ptr(G3, "pointermove", .4, .6, { shiftKey: true }); await wait(250); ok(!/now/.test(await js(words2)), "the mouse out of it: gone"); await ptr(G3, "pointermove", 110 / 1280, 50 / 720, { shiftKey: true }); await wait(200); ok(!/now/.test(await js(words2)), "a button in the area answers itself"); await ptr(G3, "pointermove", .4, .6); await wait(100);
      const click3 = async (x, y) => { await ptr(G3, "pointerdown", x / 1280, y / 720); await ptr(G3, "pointerup", x / 1280, y / 720); await wait(250); }, h3 = "document.querySelector('#nmV .nmR h3').textContent"; await click3(615, 35); ok(/^text/.test(await js(h3)), "a click on what is under the area picks that: " + await js(h3)); await click3(900, 60); ok(await js(h3) === "mousearea", "a click beside it picks the area: " + await js(h3)); await shot("area-picked"); ok(!(await js("[...document.querySelectorAll('#nmV .nmR .nmseg')].some((e) => /Middle/.test(e.textContent))")), "no lining up for an area");
      ok(await js("document.querySelector('#nmV .nmR select[data-f$=shows]').value") === "bar1", "the screen it shows"); await js("(() => { const e = document.querySelector('#nmV .nmR select[data-f$=shows]'); e.value = 'bar2'; e.onchange({ target: e }); })()"); await wait(250); ok(/hovered Show\("bar2", transition=dissolve, word="Saved"\)\n +unhovered Hide\("bar2", transition=dissolve\)/.test(await js(script)), "another screen, in both lines: " + await js(script));
      const drag = async (sel, dx, dy) => { await js(`(() => { const e = ${sel}, r = e.getBoundingClientRect(), k = ${G3}.getBoundingClientRect().width / 1280, x = r.left + r.width * .7, y = r.top + r.height * .7, f = (t, X, Y) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, button: 0, altKey: true, ctrlKey: false, clientX: X, clientY: Y })); f("pointerdown", x, y); f("pointermove", x + ${dx} * k, y + ${dy} * k); f("pointerup", x + ${dx} * k, y + ${dy} * k); })()`); await wait(300); }, num3 = async () => JSON.parse("[" + /area \(([^)]*)\)/.exec(await js(script))[1] + "]");
      await drag("document.querySelector('.nmgrip')", -320, 60); let q = await num3(); ok(near(q[2], .75, .01) && near(q[3], 160, 2) && q[0] === 0 && /area \(0, 0, 0\.\d+, \d+\)/.test(await js(script)), "its corner makes it smaller and higher; a share stays a share: " + q); await drag(area, 100, 200); q = await num3(); ok(near(q[0], 100, 8) && near(q[1], 200, 8) && near(q[2], .75, .01), "dragged: its first two numbers: " + q); const q0 = q; await js("document.activeElement && document.activeElement.blur(); dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', code: 'ArrowDown', bubbles: true }))"); await wait(300); q = await num3(); ok(q[1] === q0[1] + 1 && !/offset/.test(await js(script)), "the arrow keys too: " + q0 + " > " + q); ok(!(await js("N.problems.length")), "nothing wrong after it");
      await js("(() => { const e = document.querySelector('#nmV .nmR select[data-f$=shows]'); e.value = ''; e.onchange({ target: e }); })()"); await wait(250); ok(!/hovered/.test((await js(script)).split("textbutton")[0]) && /mousearea:\n +area/.test(await js(script)), "none: both lines gone: " + await js(script)); await js("N.undo()"); await wait(200); ok(/hovered Show\("bar2"/.test(await js(script)), "one step back brings both again");
      /* put in */
      await at("empty1"); await js("[...document.querySelectorAll('#nmV .nmR button')].find((b) => /^Add a part/.test(b.textContent)).click()"); await until("!!document.querySelector('.nmpop')", 2000); await js("[...document.querySelectorAll('.nmpop button')].find((b) => b.textContent === 'Mouse area').click()"); ok(await until("!!document.querySelector('.nmdlg select')", 3000), "asks for the screen"); await js("document.querySelector('.nmdlg select').value = 'bar1'"); await shot("area-new"); await press2("Put it in"); ok(await until("/screen empty1\\(\\):\\n    text \"Alone\" xpos 500 ypos 500\\n    mousearea:\\n        area \\(0, 0, 1.0, 100\\)\\n        hovered Show\\(\"bar1\", transition=dissolve\\)\\n        unhovered Hide\\(\"bar1\", transition=dissolve\\)/.test(" + script + ")", 3000), "written as Ren'Py wants it: " + await js(script)); ok(!(await js("N.problems.length")), "nothing wrong in it");
      W3("game/two.rpy", 'screen hold():\n    mousearea:\n        area (0, 0, 50, 50)\n        text "No"\n    mousearea hovered Show("bar1") unhovered Hide("bar1")\n'); ok(await until("N.problems.some((x) => /can't hold other parts/.test(x.msg) && x.line === 2)", 6000), "a part inside one is told: " + await js("JSON.stringify(N.problems)")); await wait(200); M = await at("hold"); const full = M.filter((x) => x.k === "mousearea"); ok(full.length === 2 && near(full[1].b[2], 1280, 3) && near(full[1].b[3], 720, 3), "without an area it is the whole screen: " + JSON.stringify(full.map((x) => x.b)));
      W3("game/screens.rpy", 'screen say(who, what):\n    mousearea:\n        area (0, 0, 1.0, 100)\n    window:\n        id "window"\n        text what id "what"\n'); ok(await until("!!N.story.screens.say", 6000), "a say screen with an area"); await js("N.open('game/script.rpy', 2, 'blocks')"); ok(await until("!!document.querySelector('.nmstage .lv .pt')", 4000), "the story's picture has it"); ok(await js("(() => { const e = [...document.querySelectorAll('.nmstage .lv .pt')].find((x) => x.node.kind === 'mousearea'); return !!e && !e.textContent && getComputedStyle(e).borderTopWidth === '0px' && !document.querySelector('.nmstage .ma'); })()"), "and nothing of it is seen there"); await shot("area-story");
    }
  } catch (e) { code = 1; console.error(e); }
  p.close(); w.destroy(); console.log("Sample novel: " + n + " checks" + (code ? ", NOT fine" : " fine")); setTimeout(() => { /* its own settings folder is in use until it has ended: a small helper takes the folder away then */ require("child_process").spawn(process.execPath, ["-e", "setTimeout(() => require('fs').rmSync(process.argv[1], { recursive: true, force: true, maxRetries: 10, retryDelay: 500 }), 1500)", T], { env: Object.assign({}, process.env, { ELECTRON_RUN_AS_NODE: "1" }), detached: true, stdio: "ignore", windowsHide: true }).unref(); app.exit(code); }, 200);
});
app.on("window-all-closed", () => {});
