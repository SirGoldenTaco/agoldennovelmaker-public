/* aGoldenNovelMaker's own project: small files with a word at each place where something goes. @@NAME@@ and the like are filled in */
window.NMTEMPLATE = {
"game/script.rpy": `# The story. Ren'Py begins at the label "start".
# Open this file as Tree or Blocks to write it without code.

label start:

    scene black

    "This is the first line of @@NAME@@."

    menu:
        "Where does the story go?"

        "Somewhere bright":
            $ courage += 1
            jump bright

        "Somewhere quiet":
            jump quiet

label bright:

    "It is bright here."
    return

label quiet:

    "It is quiet here."
    return
`,
"game/characters.rpy": `# The characters. Each line makes one:
#   define short_name = Character("Name shown", color="#colour of the name", image="first word of their pictures")
# In the story, a line of theirs is then:   short_name "What they say."
# Pictures go in game/images. A file called "mira happy.png" is shown with:   show mira happy

define narrator = Character(None)
`,
"game/values.rpy": `# What the story remembers.

# default: a value of this playthrough. It is saved with the game and can change:
#   $ courage += 1
default courage = 0

# persistent: kept over all playthroughs, for endings that were reached and the like.
default persistent.endings = 0

# define: a value that never changes while playing.
#   define gui.text_size = 33
`,
"game/customscreens.rpy": `# Your own screens: maps, a phone, a bag, anything that isn't in Ren'Py's menus (those are in screens.rpy).
# In the story:   show screen courage_box     and     hide screen courage_box

screen courage_box():
    frame:
        xalign 1.0
        yalign 0.0
        text "Courage: [courage]"
`,
"game/transforms.rpy": `# Movements, for characters and for screens. In the story:   show mira happy at slide_in

transform slide_in:
    xalign 0.0 yalign 1.0 alpha 0.0
    easein 0.6 xalign 0.25 alpha 1.0

transform breathe:
    yalign 1.0
    ease 1.5 zoom 1.01
    ease 1.5 zoom 1.0
    repeat
`,
"game/options.rpy": `# The novel's name, number and settings.

define config.name = _("@@NAME@@")
define config.version = "1.0.0"
define config.screen_width = @@W@@
define config.screen_height = @@H@@
define config.save_directory = "@@SAVE@@"
define config.window_title = "@@NAME@@"
define build.name = "@@SAVE@@"
`
};
