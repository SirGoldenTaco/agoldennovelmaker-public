## What changed

- **The code view knows all of Ren'Py's documentation.** Suggestions (**Ctrl + Space**, or as you type) now have every documented function, action, setting, style and movement property, text tag and text shader, with what goes in the brackets shown beside it. They go by where you are: a screen offers its parts and settings, `action` offers actions, a movement its steps, a style its properties, and `{` in a line of speech the text tags. Names your Ren'Py version doesn't have yet are left out. The lists in **Screens** have the added settings too.
- **Fixed: layered pictures (`layeredimage`) show as in the game.** `auto` groups, `group multiple`, `when`, `if_any`, `if_all`, `if_not`, `if` / `elif` / `else`, `prefix`, `variant`, `null`, `image_format`, a look in several groups, and `LayeredImageProxy` were left out or shown wrong.
- **Fixed: a layered picture keeps its other looks from line to line.** After `show eileen happy`, `show eileen dress` stays happy, and `-happy` takes it away, the way Ren'Py does it.
- **In Images**, a layered picture has a list for each group and a button for each look that goes together with others.
