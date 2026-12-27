# Lines that are all fine in Ren'Py 8: the app must not call any of them a problem. A made-up novel.
init offset = -1

define e = Character("Elm", color="#c8ffc8", what_prefix='"', what_suffix='"', image="elm")
define narrator = nvl_narrator
define config.name = _("A made-up novel")
define gui.show_name = True
define -2 early_one = 3
define config.layers = ['master', 'transient', 'screens', 'overlay']
define audio.theme = "audio/theme.ogg"
define flash = Fade(0.1, 0.0, 0.5, color="#fff")
define slow = {"master": Dissolve(1.0)}
define config.tag_layer["popup"] = "overlay"
define build.classify_list += [("a", "b")]
default points = 0
default persistent.seen = False
default preferences.text_cps = 40
default bag = [
    "key",
    "lamp",
]

image bg room = "bg_room.png"
image bg dark = im.MatrixColor("bg_room.png", im.matrix.brightness(-.5))
image black = Solid("#000")
image elm happy:
    "elm_happy.png"
    pause 0.5
    "elm_happy2.png" with Dissolve(0.5, alpha=True)
    pause 0.5
    repeat
image snow = SnowBlossom("flake.png", count=10)
image movie = Movie(play="intro.webm", size=(400, 300))
image half elm = ConditionSwitch("points > 1", "elm_a.png", "True", "elm_b.png")

layeredimage maya:
    always:
        "maya_base"
    group outfit auto:
        attribute dress default:
            "maya_dress"
        attribute jeans
    group face:
        pos (10, 20)
        attribute smile default null
        attribute frown if_any ["dress"]:
            "maya_frown"
    if points > 3:
        "maya_star"
    elif points > 2:
        "maya_moon"
    else:
        "maya_sun"
    attribute hat if_not "jeans" at tilt

transform tilt(d=1.0, *, deg=15):
    rotate deg
    linear d rotate 0
transform bob:
    yoffset 0
    ease 1.0 yoffset -10
    ease 1.0 yoffset 0
    repeat
transform many:
    xalign 0.5 yalign 1.0
    parallel:
        linear 1.0 alpha 1.0
    parallel:
        easein_bounce 1.0 zoom 1.2
    on show, replace:
        alpha 0.0
        easeout 0.3 alpha 1.0
    on hide:
        linear 0.3 alpha 0.0
    choice 2.0:
        pause .2
    choice:
        block:
            time 1.0
            xoffset 3
    contains:
        "elm_happy.png"
    function moves
    event done
    warp moves 1.0 xpos 3
    linear 2.0 xalign 1.0 knot 0.2 knot 0.4
    linear 2.0 around (0.5, 0.5) radius 100 clockwise circles 2
    matrixcolor TintMatrix("#6a6a6a") * SaturationMatrix(0.5)
    matrixtransform RotateMatrix(0, 45, 0)
    linear 1.0 matrixcolor TintMatrix("#ffffff")
    blur 10
    blur None
    crop (0, 0, 100, 100)
    crop_relative True
    additive 0.5
    maxsize (100, 100)
    fit "contain"
    xysize (100, 1.0)
    offset (1, 2)
    anchor (0.5, 1.0) pos (0.5, 1.0)
    perspective True
    zpos 100
    gl_blend "add"
    shader "game.wave"
    u_time 1.0
    mesh True
    events False
    animation
    pass

init python:
    import random
    def moves(trans, st, at):
        return 0
    class Bag(object):
        """A bag: with a colon"""
        def __init__(self, **kwargs):
            self.items = {"a": [1, 2], 'b': (3, 4)}
    renpy.music.register_channel("ambient", "sfx", loop=True)
init -5 python in shop:
    price = 5
python early:
    def parse_smart(lexer):
        return lexer.rest()
    renpy.register_statement("smart", parse=parse_smart)
init 5:
    define later_one = 2
    image late = "late.png"

style big_text is text:
    size 40
    color "#fff" hover_color "#ff0"
    outlines [ (2, "#000", 0, 0) ]
style big_button:
    take button
    background Frame("frame.png", 10, 10)
    hover_background Frame("hover.png", 10, 10)
    xysize (100, 40)
    selected_idle_color "#fff"
style pref_vbox:
    variant "small"
    xsize 675

testcase default:
    click "Start"

screen say(who, what):
    window:
        id "window"
        if who is not None:
            window:
                id "namebox"
                style "namebox"
                text who id "who"
        text what id "what"
    if not renpy.variant("small"):
        add SideImage() xalign 0.0 yalign 1.0

screen everything(items, n=3, *args, **kwargs):
    modal True
    zorder 100
    tag menu
    variant ["small", "touch"]
    layer "overlay"
    sensitive points > 1
    roll_forward True
    style_prefix "game_menu"
    default chosen = None
    $ total = len(items)
    python:
        total += 1
    on "show" action Function(renpy.restart_interaction)
    on ["hide", "replaced"] action NullAction()
    key "K_ESCAPE" action Return()
    key ["K_a", "K_b"] action Hide("everything"), Return()
    timer 0.5 repeat True action SetScreenVariable("chosen", 1)
    add "bg room" at tilt
    add "elm_happy.png" xpos 10 ypos 20 zoom 0.5
    add Solid("#0008")
    add "gui/[prefix_]star.png":
        align (0.5, 0.5)
    frame:
        background None
        has vbox:
            spacing 10
        label _("Title"):
            text_size 30
        text "[points] points" size 20 color "#fff" at bob
        text _("Words"):
            size 20
        null height 10
        textbutton _("Yes") action [SetVariable("points", 1), Return(True)] sensitive (points > 0) selected (points == 3)
        textbutton "No":
            action Return(False)
            hovered tt.Action("x")
            tooltip "Nothing"
            text_style "big_text"
        button:
            action NullAction()
            alternate Return()
            text "In a button"
        imagebutton:
            auto "gui/button_%s.png"
            focus_mask True
            action Jump("start")
            at transform:
                alpha 0.5
                on hover:
                    linear .2 alpha 1.0
        imagebutton idle "a.png" hover "b.png" action NullAction()
    viewport id "vp":
        draggable True
        mousewheel True
        arrowkeys True
        scrollbars "vertical"
        side_yfill True
        vbox:
            for i, item in enumerate(items):
                textbutton item.caption action item.action
            for item in items index item.id:
                if not item:
                    continue
                elif item == 3:
                    break
                else:
                    text "x"
    vbar value YScrollValue("vp")
    bar value Preference("text speed") xsize 200
    bar value StaticValue(1, 10) style "slider"
    vpgrid:
        cols 2
        spacing 5
        for i in range(4):
            text "[i]"
    grid 2 2:
        transpose False
        text "a"
        text "b"
        text "c"
        text "d"
    side "c b r":
        area (100, 100, 600, 400)
        text "c"
        text "b"
        text "r"
    fixed:
        fit_first True
        input id "who" default "x" length 20 allow "abc" changed print
        input value VariableInputValue("points")
    imagemap:
        ground "ground.png"
        hover "hover.png"
        hotspot (0, 0, 10, 10) action Return("a")
        hotspot (0, 20, 10, 10) action Return("b"):
            tooltip "b"
        hotbar (0, 40, 10, 10) value StaticValue(1, 2)
    draggroup:
        drag:
            drag_name "a"
            child "a.png"
            droppable False
            dragged moves
            xpos 100
    mousearea:
        area (0, 0, 1.0, 100)
        hovered Show("say")
    nearrect:
        focus "tooltip"
        prefer_top True
        text "tip"
    dismiss action Return()
    use say("a", "b")
    use say("a", what="b") id "x"
    use expression "say" pass ("a", "b")
    showif points > 3:
        text "many"
    elif points > 1:
        text "some"
    else:
        text "none"
    transform:
        zoom 0.5
        text "small"
    transclude

label main_menu:
    return
label splashscreen:
    scene black
    with Pause(1)
    show text "{size=+10}Made by nobody{/size}" with dissolve
    with Pause(2)
    show text "{cps=20}Slowly{/cps}" at truecenter
    hide text with dissolve
    return
label start(name="x", *args):
    scene bg room with fade
    scene bg room at tilt, bob
    scene bg room with fade:
        blur 10 matrixcolor TintMatrix("#6a6a6a")
    scene
    scene expression "bg_room.png"
    show elm happy at left, bob behind maya zorder 10 with dissolve
    show elm happy as twin onlayer overlay
    show elm:
        xalign 0.5
        linear 1.0 xalign 1.0
    show elm happy -sad
    show expression "elm_%d.png" % points as elm
    show screen everything([1, 2], n=2)
    show screen say("a", "b") with dissolve
    show layer master at bob
    show layer master:
        blur 5
    show layer master
    camera at bob
    camera:
        perspective True
        ypos 200
    camera
    hide screen everything
    hide elm onlayer master with moveoutleft
    call screen everything([1]) with dissolve
    call screen say("a", "b") nopredict
    window show
    window hide dissolve
    window auto
    with None
    with dissolve
    nvl clear
    nvl show dissolve
    pause
    pause 1.0
    pause(1.05)
    play music "audio/theme.ogg" fadein 1.0 fadeout 1.0 loop if_changed
    play music [ "a.ogg", "<from 5 to 15.5>b.ogg" ] noloop volume 0.5
    play sound audio.theme
    play ambient theme
    queue music "c.ogg"
    stop music fadeout 1.0
    voice "v1.ogg"
    voice sustain
    e "Hello, [name]! {b}Bold{/b}{w=.5} and {i}more{/i}.{nw}"
    e happy "With a look."
    e @ happy "Only for this line."
    e happy @ -sad "Both." with vpunch
    e "Kept" id start_12345678
    e "With arguments." (what_size=20, interact=False)
    "Narration with a 100%% sure thing."
    "Two" "Names here."
    extend " And more."
    'Single quotes don\'t matter.'
    """
    Several paragraphs.

    In one go.
    """
    e """One.

    Two."""
    e r"raw \n"
    "A long line that goes on \
    over here."
    $ points += 1; name = "y"
    $ renpy.pause(0.5, hard=True)
    python:
        x = {
            "a": 1,
        }
        if x: points = 2
    python hide:
        y = 1
    if points > 1 and not persistent.seen:
        pass
    elif points in (1, 2):
        jump second
    else:
        call second from _call_second
        call second(1, b=2) from _call_second_1
        call expression "second" pass (1) from _call_expression
    while points < 3:
        $ points += 1
    menu pick_one:
        set seen_choices
        e "What now?"
        "Go" if points > 1:
            jump second
        "Stay" (icon="x"):
            pass
        "Leave" (icon="x") if points:
            return
    menu (screen="choice", n=2):
        "Go":
            jump .local
    menu:
        "Words before the choices"
        "Go":
            pass
label .local:
    smart anything goes here
    jump expression "second"
label second(a=1, b=2) hide:
    label .deep:
        pass
    return points
label _hidden_one:
    $ quick_menu = False
    return

translate french start_636ae3f5:
    # "x"
    "y"
translate french strings:
    old "Yes"
    new "Oui"
translate french python:
    gui.text_font = "x.ttf"
translate french style default:
    size 20
rpy python 3
rpy monologue double

# how tools that bring scripts back write them
init -501 screen quiet():
    zorder 100
    text "x":
        style_suffix "small"
        at bob
init 1 style quiet_text is default
init -1 style quiet_text:
    size gui.text_size
init 2 image quiet = "a.png"
init -2 transform still:
    xpos 1
init 3 default late_two = []
init python hide:
    a = 1
init -1 python hide in shop:
    b = 1
init offset = 0
screen quick_menu():

    variant "touch"

    zorder 100

    if quick_menu:

        hbox:
            style_prefix "quick"

            xalign 0.5
            yalign 1.0

            textbutton _("Back") action Rollback()
            textbutton _("Skip") action Skip() alternate Skip(fast=True, confirm=True)
            textbutton _("Auto") action Preference("auto-forward", "toggle")
screen saving(title):
    default page_name_value = FilePageNameInputValue(pattern=_("Page {}"), auto=_("Automatic saves"), quick=_("Quick saves"))
    use game_menu(title):
        fixed:
            order_reverse True
            button:
                style "page_label"
                key_events True
                xalign 0.5
                action page_name_value.Toggle()
                input:
                    style "page_label_text"
                    value page_name_value
            grid gui.file_slot_cols gui.file_slot_rows:
                style_prefix "slot"
                for i in range(gui.file_slot_cols * gui.file_slot_rows):
                    $ slot = i + 1
                    button:
                        action FileAction(slot)
                        has vbox
                        add FileScreenshot(slot) xalign 0.5
                        text FileTime(slot, format=_("{#file_time}%A, %B %d %Y, %H:%M"), empty=_("empty slot")):
                            style "slot_time_text"
                        key "save_delete" action FileDelete(slot)
            if config.has_autosave:
                textbutton _("{#auto_page}A") action FilePage("auto")
screen history():
    predict False
    use game_menu(_("History"), scroll=("vpgrid" if gui.history_height else "viewport"), yinitial=1.0, spacing=gui.history_spacing):
        for h in _history_list:
            window:
                has fixed:
                    yfit True
                if h.who:
                    label h.who:
                        style "history_name"
                        substitute False
                        if "color" in h.who_args:
                            text_color h.who_args["color"]
                $ what = renpy.filter_text_tags(h.what, allow=gui.history_allow_tags)
                text what:
                    substitute False
screen confirm(message, yes_action, no_action):
    modal True
    add "gui/overlay/confirm.png"
    key "game_menu" action no_action
    frame:
        vbox:
            label _(message):
                style "confirm_prompt"
                xalign 0.5
screen skip_indicator():
    frame:
        hbox:
            text "▸" at delayed_blink(0.0, 1.0) style "skip_triangle"
transform delayed_blink(delay, cycle):
    alpha .5
    pause delay
    block:
        linear .2 alpha 1.0
        pause .2
        linear .2 alpha 0.5
        pause (cycle - .4)
        repeat
label odd_ones:
    $ _window = True
    show elm happy at Transform(xalign=0.5, matrixcolor=TintMatrix("#fff"))
    show elm happy at bob, Position(xpos=0.3)
    show bg room at bob:
        xpos 0
    show image "a.png" as tag_a
    show movie at truecenter
    scene white with Dissolve(.5)
    e.happy "Said by a character kept in another."
    shop.owner "Hello."
    "{fi=0-0.5-30}{size=+5}Some minutes later... \n20 minutes until class{/size}{/fi}" with Dissolve(.25)
    show text "{fi=0-0.5-30}{size=+5}Some minutes later... \n20 minutes until class{/size}{/fi}" with Dissolve(.25)
    $ renpy.movie_cutscene("a.webm")
    play sound "a.ogg" channel "x"
    play music "a.ogg" fadein(1.0)
    stop sound
    stop ambient fadeout 2
    pause .5
    centered "In the middle"
    vcentered "And so"
    nvl_narrator "x"
    menu:
        with dissolve
        "A" if (points == 1) and bag:
            $ points = 1
        "B":
            jump odd_ones
    if persistent.permanent == True:
        if not points: 
            pass
    return
