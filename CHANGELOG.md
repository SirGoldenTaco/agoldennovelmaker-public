# What changed in aGoldenNovelMaker

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.13.0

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

## 1.12.4

- **Your GUI pictures are kept safe.** The pictures in `game/gui` are copied into this app's own folder when you open a project and before each ▶ Run, every time one of them changed. Click such a picture on the left, then **Earlier copies**: bring back that one, or all of `game/gui` as it was then. What is there now is kept too, so you can always go forward again.
- Pictures that Ren'Py had already replaced before this version can't be brought back by the app: it has no copy of them.

Nothing else changes in your projects.

## 1.12.3

- **Fixed: your own GUI pictures were replaced by Ren'Py's default ones at every ▶ Run** (`namebox.png`, `notify.png`, `textbox.png` and the rest of `game/gui`; [#1](https://github.com/SirGoldenTaco/agoldennovelmaker-public/issues/1)). Projects made with this app held a file of Ren'Py's own template, `guisupport.rpy`, that draws them again each time. New projects no longer get it. When you open or run a project that has it, the app asks once and takes that part out; your pictures and everything else stay as they are (if a default picture the menus need is missing, Ren'Py draws that one first). Pictures that were already replaced have to be put back in `game/gui` from your own copies: Ren'Py kept none.
- **Fixed: a new project got Ren'Py's standard size, colours and title** instead of the ones you picked. It is now made with the same steps as in Ren'Py's own launcher, with the pictures for phones too. If Ren'Py can't finish it, the app says so.
- **Fixed: the main button of a question** (such as Yes or Take it out) is gold now, in every theme (it was grey).
- **Settings → Suggest or report a bug** has its own icon, a light bulb, and sits just above Logs.
- The "Get aGoldenHub" bar (off until you turn it on) also lists aGoldenCOF and QTARS.
- The build waits for the virus scans of its own files and prints their results, so anyone can read them in its log.

Nothing else changes in your projects.

## 1.12.2

- **Fixed: messages at the bottom** sit above the "Get aGoldenHub" bar when you turn that bar on (it covered half of them).
- **Fixed: the start setup** no longer shows a second scroll bar at the edge of the window.

Nothing changes in your projects.

## 1.12.1

- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **Fixed: a page or pop-up as large as the window** no longer has its own buttons under the window's – ▢ ✕.

Nothing changes in your projects.

## 1.12.0

The story picture shows more of what Ren'Py's documentation describes:

- **Side images.** The one with the most of the character's looks is picked, as in the game, and looks are remembered for someone who isn't on screen. `config.side_image_tag` and `config.side_image_only_not_showing` count too.
- **Speech bubbles** (`kind=bubble`): with your own bubble screen, `bubble.properties` and `bubble.expand_area`, at the places you gave them in the game (`bubble.json`).
- **The click-to-continue sign** (`ctc`): right after the words, at its own place, in your say screen, or your own `ctc` screen.
- **`renpy.input`**: a line that asks for something shows your input screen, with its question and default.
- **Text shaders**: `wave`, `jitter`, `offset`, `texture` and `linetexture`, from `{shader=...}`, a style's `textshader` or `config.default_textshader`.
- **Pictures**: `AlphaMask`, `Tile`, `SnowBlossom` (falling pictures) and `At` with your transforms. `FontGroup` uses each font for its own letters.
- **Fixed: `image side ...` lines** were read without the word "side", so those pictures were listed under the character and never shown beside the text.
- **Fixed: `area`** puts a part of a screen at its top left corner, also when its style lines it up elsewhere.

## 1.11.0

- **The code view knows all of Ren'Py's documentation.** Suggestions (**Ctrl + Space**, or as you type) now have every documented function, action, setting, style and movement property, text tag and text shader, with what goes in the brackets shown beside it. They go by where you are: a screen offers its parts and settings, `action` offers actions, a movement its steps, a style its properties, and `{` in a line of speech the text tags. Names your Ren'Py version doesn't have yet are left out. The lists in **Screens** have the added settings too.
- **Fixed: layered pictures (`layeredimage`) show as in the game.** `auto` groups, `group multiple`, `when`, `if_any`, `if_all`, `if_not`, `if` / `elif` / `else`, `prefix`, `variant`, `null`, `image_format`, a look in several groups, and `LayeredImageProxy` were left out or shown wrong.
- **Fixed: a layered picture keeps its other looks from line to line.** After `show eileen happy`, `show eileen dress` stays happy, and `-happy` takes it away, the way Ren'Py does it.
- **In Images**, a layered picture has a list for each group and a button for each look that goes together with others.

## 1.10.0

- **New window.** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of Windows' plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference: resting the mouse on the maximize button no longer shows Windows 11's layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **Fixed: update messages in English.** What the app says when it can't check for or save an update is now in your language too.

Nothing in your projects changes, and there are no new internet connections.

## 1.9.0

- **New: `style` values in the screen editor.** Click a part to see every style behind it, the nearest first: its own, then the ones it is made from. Change a value, its colour or the parent right there, add a setting, or empty one to take it out; the picture follows at once. A value that a nearer style overrides is dimmed.
- **One-line styles count too.** `style window is default` shows with its parent, even when the style has no block, and all the lines of one style in different places are shown together.
- **All styles of the game.** With nothing picked you see every style, those of this screen first, with a search box. A style that a part looks for but your scripts don't have can be made with one click.
- **Beside the code as well.** On a `style` line in the code, the panel on the right shows that style and what it is made from, ready to change.
- **New: screenshots.** F12, or the new **Screenshot** button beside **Pop out**, saves the picture you see in Story or Screens as a PNG at the game's real size, with its shaders, movements at that moment and pointed-at looks, and without the editor's outlines. F12 works in the pop-out window too. Pick the folder in *Settings → Screenshots* and another key in *Settings → Keys*.
- **Closer to Ren'Py:** the name and the words of a `say` screen are drawn with `say_label` and `say_dialogue` even when the screen doesn't name them, and `clear` in a style now really clears what came before.

## 1.8.2

- **New: hold Shift and point at a button in the Story picture too.** The choices and the quick menu show their hover picture, colours and movement there, as in the game. Until now only the screen editor did that.
- **Clean-up:** a few old, unused parts of the code are gone. Nothing you use changed.

## 1.8.1

- **Fixed: a transform with `on show` or `on hide` plays its other lines too.** One such block made the preview play only that block and leave out everything before it. The lines before it now play first, the way Ren'Py does it, also in the story and in the screens.
- **New: Normal, On show and On hide are apart in Transforms.** Three buttons above the picture pick which one is played and shown in the table, each with its own time. **Add on show** or **Add on hide** makes the one that is missing, and a note says so when Ren'Py would never get to it.
- **New: the values of `gui.rpy` in the screen editor.** Click a part to see the colours, the font and the size that count for it, and change them right there; the picture follows at once. With nothing picked you see all of them, with a search box. The colour, font and size boxes of a part suggest your `gui.` names and fonts.
- **New: hold Shift and point at a button** in the screen editor to see it as in the game with the mouse on it: its hover picture and colours, its tooltip, what `hovered` sets, and its `on hover` and `on idle` movement. The script isn't changed. Another key, or none, can be picked in **Settings → Keys**.
- **Fixed:** the time under a movement no longer runs past its end.

## 1.8

- **New: several novels at once.** **+** or Ctrl + T opens another tab in the same window. Each tab runs by itself, with its own novel, undo, preview and Ren'Py check. Ctrl + Tab goes to the next one, Ctrl + W closes one (all three can be changed in **Settings → Keys**). A novel that is open already comes to the front instead of opening twice.
- **Fixed: the box you type in no longer closes when the app saves.** Saving drew the page again and put a new box in place of the one you were typing in, which closed its list and the input window for Japanese, Chinese and Korean. It is now the same box all along.
- **New: a Save button, and when it saves by itself** (**Settings → Saving**): a moment after each change (as before), every 30 seconds up to every 240 minutes, or never. The bottom line and a dot on the tab say what isn't saved yet.
- **New: your session comes back after a crash or a power cut.** The app asks whether to **Restore** the open novels, with the text that wasn't saved, or **Start new**. Starting new throws nothing away: opening a novel offers its unsaved text again. It can also open the last novels at every start (off).
- **New: colours in the code view.** A square of its colour stands before every colour code; click it for a colour picker. The colours your project already uses are suggested as you type one.
- **Changed:** scripts are fully on the disk before they replace the old file, so a power cut can't leave an empty one. Two novels in folders with the same name now keep their daily copies apart.
- **Changed (Windows):** every version unpacks to the same folder, so Windows' firewall doesn't ask again after each update. The Danger zone in the Settings list is easier to read in Light.

What isn't saved yet and the list of open novels are kept only in the app's own `Settings` folder. No new internet connections, and every new setting starts as the app worked before.

## 1.7.2

- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **Backup on your own server (WebDAV / Nextcloud):** the copies kept there are in the list too, so they can be compared or brought back, and only the number of copies you chose is kept.

No new internet connections, and every new setting starts off.

## 1.7.1

- **Fixed: typing in the code view.** After a short pause the text box lost the cursor, so you had to click it again before every few letters. The cursor, the list of suggestions and letters put together from several keys (Japanese, Chinese, Korean, accents) now stay while the novel is saved.
- **Changed: the version has a third number.** It goes up for small updates and fixes, the second one for something big. **Check for updates** works as before.
- **New: choose which places to replace.** Every place in **Find in all scripts** has a tick box: untick one and **Replace** leaves it as it is. Long lists can be shown to the end.
- **New: corrected dialogue back into the scripts** (Project menu). Save the dialogue as a table, have it corrected in a spreadsheet, then bring it back: every line that would change is shown first, with the old and the new words, and you choose which ones go in. Text tags like {i} stay in place, lines that moved are found by their old words, and one **Undo** takes it all back. Tables from Excel, LibreOffice and Google Sheets work.
- **New: voice check** (Project menu, or **Voice** on a character's page): how many lines of each character have a voice, which have none, and which name a file that isn't there. It knows voice lines and Ren'Py's own automatic voices, shows the file name a line needs, and saves the list for your voice actors.
- **Changed: the dialogue table has two more columns:** the old text, to find each line again, and the voice file, once the novel has voices.

No new internet connections, and nothing is switched on.

## 1.6–1.7

- **New: several parts at once in Screens.** Ctrl + click picks them, in the picture or in the list. Then drag or use the arrow keys to move them together, line them up with each other, give them the same space in between (**Evenly**), copy or remove them. One **Undo** takes it back.
- **New: find and replace in all scripts** (Project menu, or Ctrl + Shift + F). Every place is listed before anything changes, a click opens it, and **Replace all** is one **Undo**. It can match capitals or whole words, or look only at what is read. Your translations are left alone.
- **New: save the dialogue as a file** (Project menu): everyone's lines or one character's, as text or as a table (.csv), for voice actors or to read it through. The file goes where you choose.
- **New: parts snap into place in Screens.** A part you drag catches on the middle of the screen, its edges and the other parts, and a thin line shows where. Hold Alt to place it freely; **Settings → Keys** changes that key.
- **New: line a part up with one click.** **Across** (left, middle, right) and **Down** (top, middle, bottom) in the settings of a part. In a column or a row only the direction that can change is offered.
- **New: your novel in numbers** (Project menu): words, reading time, choices and endings, who speaks how much, each script's share, and the pictures, sounds and videos that no script names. **Copy** puts the numbers on the clipboard. It only looks; nothing is changed or removed.

No new internet connections, and nothing is switched on.

## 1.5

- **New: zoom in on the picture in Screens.** Shift + mouse wheel (or Ctrl), or the − and + buttons, up to 800%. What is under the pointer stays where it is, the middle mouse button drags the picture around, and parts you drag while zoomed in land more exactly.
- **New: the code view's keys can be changed too.** **Settings → Keys** now also has suggest, find, replace, go to a line, mark the next same word, comment, and move the line up or down. A letter alone isn't allowed there, so typing always works.

No new internet connections, and nothing is switched on.

## 1.4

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

## 1.3

- **The tree shows every choice.** A `menu:` written at the left edge, not indented under its label, was missing from the tree together with everything after it. Ren'Py goes straight on into it, and now the tree does too. Found by **licorecoil**, thank you!
- **Choices that lead to the same label meet again** in the tree: that label is drawn below them, instead of as a separate tree off to the side.
- **Fixed:** the scene pictures after a menu with a name could lose their background and characters.

## 1.2

- **Check for updates works.** In 1.0 and 1.1 it always said it couldn't reach GitHub, whatever your connection. Those two can't update themselves: close the app, download this version by hand once, and from then on it updates itself. Found by **licorecoil**, thank you!
- **A new version opens as the new version,** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first.

## 1.1

Mostly what **licorecoil** found while using 1.0. Thank you!

- **New: Audio.** Hear every sound, see it as a wave, and change it: keep or cut a part, fade, louder, quieter, faster, slower, a loop without a jump, one sound over another.
- **New: Video.** Play every video and change it: keep a part, cut the edges, turn, size, speed, fades, its sound, or save one moment as a picture.
- **New: Build.** The rules for the finished game (`build.classify`, `build.archive`, `build.documentation`) as lists, with where every file goes and why.
- **Scenes and screens look like your game,** not like this app: the text box, fonts, sizes, colours and button pictures come from your `gui.rpy`, `screens.rpy` and `gui` folder.
- **Pop out:** the scene or a screen in its own window, at the game's real size, following along while you write.
- **Tints and shaders are shown:** `matrixcolor` such as `TintMatrix("#ffffff")`, blur, and your game's own shaders.
- **Movements that run only once can be played,** and so can the ones for pointing at a button or with settings of their own.
- **Your Ren'Py folder is found whatever it is called,** such as `renpy-8.3.3-sdk`, also with several versions side by side.
- **No more false errors** on `show text "…"` and other lines Ren'Py accepts.
- **Try the sample novel** on the start page: a short made-up story to look around in.

## 1.0

- **The first public version.** A visual novel maker for Ren'Py, on Windows.
- **Story** as a tree, as blocks or as code, with the scene of each line beside it: who speaks, who is there, how they come in, where they stand and how they leave.
- **Characters, Images, Values, Screens, Transforms and Languages**, each on its own tab.
- **Knows your version of Ren'Py** and marks what it can't do yet, with the line.
- **▶ Run**, **Run from here** and Ren'Py's own check, with the Ren'Py folder you add.
- **New projects** from the app's template, your own, GitHub or a .zip.
- **Assistant (optional, off):** with your own key or a model on your PC. It shows each change before anything is put in.
- **Everything starts off**, and nothing goes online until you press something. In 15 languages.
