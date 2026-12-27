## What changed

- **New: zoom the story tree with the mouse wheel.** Shift + mouse wheel makes the tree and the map of files bigger or smaller, and what is under the pointer stays where it is. Ctrl + mouse wheel does too.
- **New: your own keys.** **Settings → Keys** lists what every key does. Click one and press the key you want; if something else uses it, the app says so first. You can also pick what zooms the tree (Shift, Ctrl, Alt, or the wheel alone) and which keys make the bigger steps in Screens.
- **Fixed: dragging with the middle mouse button.** The tree now sticks to the mouse, in any direction and past its edges, and stays where you let go. Before, Windows' own scrolling took over and it ran away. All three asked for by **licorecoil**, thank you!
- **New: ▶ in Screens plays the transforms of its parts.** See how each part comes in, is pointed at or goes, stop at any moment, and check where it ends up. **Repeat** plays it again and again, **Only this part** leaves the rest still, and Space plays and stops. Asked for by **licorecoil**.
- **New: pick a part's transform right there** (`at`, with a list of yours), and **Open its transform** goes to it.
- **New: arrow keys in Screens.** They move the part you clicked by 0.01, with Shift by 0.10, with Ctrl by 0.50 (whole numbers: 1, 10 and 50). In a number field, ↑ and ↓ do the same, also in Transforms. Asked for by **licorecoil**.
- **New in Screens: Make a copy, Move up and Move down.** Ctrl + D copies the part you clicked, Delete removes it, Esc lets go of it.
- **New: sound and video changes you haven't saved are kept** when the app closes, until you save or undo them. They stay on your PC.
- **New: Fit,** next to the zoom buttons, shows the whole width of the tree at once.
- **New: Indent it under its label.** Click a menu or line that stands at the left edge, outside its label: one button indents it, and the story stays the same.
- **A `jump` or `call` with no label after it** is now marked as a problem.
- **Fixed: where a part with a transform stands in a screen.** One made bigger or turned is now placed as Ren'Py does it, offsets add up, `at transform:` blocks count, and so do values from a loop, like `at late(i * 0.5)`.
- **Fixed: a transform that is pointed at** no longer runs on into its `on idle` part when you try it.
- **Fixed: at bigger text sizes** the tree and the parts in Screens moved faster than the mouse.
- **Fixed: big text left the picture almost no room.** The columns now go below each other when the text needs the space.
- **Fixed: dragging a part whose `pos` was exactly 1.0** could write 1, which Ren'Py reads as one pixel.
- **"Already open" says which version is open,** and its title which version you just started.

No new internet connections, and nothing is switched on.
