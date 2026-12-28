## What changed

- **Fixed: a transform with `on show` or `on hide` plays its other lines too.** One such block made the preview play only that block and leave out everything before it. The lines before it now play first, the way Ren'Py does it, also in the story and in the screens.
- **New: Normal, On show and On hide are apart in Transforms.** Three buttons above the picture pick which one is played and shown in the table, each with its own time. **Add on show** or **Add on hide** makes the one that is missing, and a note says so when Ren'Py would never get to it.
- **New: the values of `gui.rpy` in the screen editor.** Click a part to see the colours, the font and the size that count for it, and change them right there; the picture follows at once. With nothing picked you see all of them, with a search box. The colour, font and size boxes of a part suggest your `gui.` names and fonts.
- **New: hold Shift and point at a button** in the screen editor to see it as in the game with the mouse on it: its hover picture and colours, its tooltip, what `hovered` sets, and its `on hover` and `on idle` movement. The script isn't changed. Another key, or none, can be picked in **Settings → Keys**.
- **Fixed:** the time under a movement no longer runs past its end.
