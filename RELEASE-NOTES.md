## What changed

Four of your reports are in this one. Thank you, licorecoil.

- **Ren'Py's error reports, explained** ([#2](https://github.com/SirGoldenTaco/agoldennovelmaker-public/issues/2)). When your novel stops, the app reads Ren'Py's own `traceback.txt` and `errors.txt` and shows **Ren'Py reported an error** at the bottom. It says in plain words what went wrong, suggests the name you may have meant, and opens the line. **Ask the assistant** sends it the report and the lines around the error, without the names of folders on your PC (only when you use the assistant; it stays off until you turn it on). They are also in the list of problems.
- **Pictures from `game/gui` in the picture picker** ([#3](https://github.com/SirGoldenTaco/agoldennovelmaker-public/issues/3)), on a side of their own.
- **New pictures without opening the project again** ([#4](https://github.com/SirGoldenTaco/agoldennovelmaker-public/issues/4)). The picture picker follows the folder by itself, puts new pictures first and has a button, **Look for new pictures**.
- **Mouse areas in Screens** ([#5](https://github.com/SirGoldenTaco/agoldennovelmaker-public/issues/5)). A `mousearea` is drawn with a dashed edge, moved by dragging and sized by its corner. Hold Shift and point at it to see the screen it shows, with its settings; that works for a button's `hovered Show(…)` too. **Add a part → Mouse area** puts one in. A part written inside a `mousearea` is marked as a problem, since Ren'Py doesn't allow it.
- **New: App lock** (Settings, off until you turn it on): a PIN, a pattern or a password before the app opens, or Windows Hello or a passkey. It hides what's in the app; it doesn't encrypt your files.
- **Fixed: the top of the window stays still.** Nothing moves when you click a tab or when the update button's text changes, and nothing hides behind the edge in a small window.
- **Fixed: search words of one novel stayed** in the search boxes when you opened another one, so its lists could look empty.
- **Still not fixed for you?** Write `/reopen` as a comment below your closed report on GitHub and it is open again. A small script in this repository does that (`.github/workflows/reopen.yml`); it runs at GitHub and only ever reopens the report it was written under.
- The "Get aGoldenHub" bar (off until you turn it on) no longer lists QTARS.

Nothing changes in your projects.
