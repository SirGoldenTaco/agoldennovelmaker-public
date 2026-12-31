## What changed

- **Fixed: your own GUI pictures were replaced by Ren'Py's default ones at every ▶ Run** (`namebox.png`, `notify.png`, `textbox.png` and the rest of `game/gui`; [#1](https://github.com/SirGoldenTaco/agoldennovelmaker-public/issues/1)). Projects made with this app held a file of Ren'Py's own template, `guisupport.rpy`, that draws them again each time. New projects no longer get it. When you open or run a project that has it, the app asks once and takes that part out; your pictures and everything else stay as they are (if a default picture the menus need is missing, Ren'Py draws that one first). Pictures that were already replaced have to be put back in `game/gui` from your own copies: Ren'Py kept none.
- **Fixed: a new project got Ren'Py's standard size, colours and title** instead of the ones you picked. It is now made with the same steps as in Ren'Py's own launcher, with the pictures for phones too. If Ren'Py can't finish it, the app says so.
- **Fixed: the main button of a question** (such as Yes or Take it out) is gold now, in every theme (it was grey).
- **Settings → Suggest or report a bug** has its own icon, a light bulb, and sits just above Logs.
- The "Get aGoldenHub" bar (off until you turn it on) also lists aGoldenCOF and QTARS.
- The build waits for the virus scans of its own files and prints their results, so anyone can read them in its log.

Nothing else changes in your projects.
