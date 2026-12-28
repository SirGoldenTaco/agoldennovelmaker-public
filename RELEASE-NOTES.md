## What changed

- **New: `style` values in the screen editor.** Click a part to see every style behind it, the nearest first: its own, then the ones it is made from. Change a value, its colour or the parent right there, add a setting, or empty one to take it out; the picture follows at once. A value that a nearer style overrides is dimmed.
- **One-line styles count too.** `style window is default` shows with its parent, even when the style has no block, and all the lines of one style in different places are shown together.
- **All styles of the game.** With nothing picked you see every style, those of this screen first, with a search box. A style that a part looks for but your scripts don't have can be made with one click.
- **Beside the code as well.** On a `style` line in the code, the panel on the right shows that style and what it is made from, ready to change.
- **New: screenshots.** F12, or the new **Screenshot** button beside **Pop out**, saves the picture you see in Story or Screens as a PNG at the game's real size, with its shaders, movements at that moment and pointed-at looks, and without the editor's outlines. F12 works in the pop-out window too. Pick the folder in *Settings → Screenshots* and another key in *Settings → Keys*.
- **Closer to Ren'Py:** the name and the words of a `say` screen are drawn with `say_label` and `say_dialogue` even when the screen doesn't name them, and `clear` in a style now really clears what came before.
