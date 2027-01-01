<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenNovelMaker" width="100%"></p>

# aGoldenNovelMaker

Makes visual novels with [Ren'Py](https://www.renpy.org), on Windows: the story as a tree, as blocks or as code, with the scene beside it. Your novel stays an ordinary Ren'Py project: plain `.rpy` files that Ren'Py and any editor open too.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

It isn't made by the Ren'Py team, and Ren'Py isn't inside it: you need Ren'Py itself (free, from [renpy.org](https://www.renpy.org)) to run and build your novel.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with an AI (Claude) and then
checked with a script, not by native speakers: a few lines may read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time. Every text is in the app itself (`web/lang/`): nothing is translated online and nothing is downloaded. Your novel's
own names, lines and files are never translated.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): the idea for this app, its name and the list of what it had to do
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-tree-dark.png"><img src="docs/screenshots/novelmaker-tree-dark.png" width="420" alt="The story as a tree"></a><br><b>The story as a tree</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-blocks-dark.png"><img src="docs/screenshots/novelmaker-blocks-dark.png" width="420" alt="The same story as blocks"></a><br><b>The same story as blocks</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-screens-dark.png"><img src="docs/screenshots/novelmaker-screens-dark.png" width="420" alt="Screens"></a><br><b>Screens</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-characters-light.png"><img src="docs/screenshots/novelmaker-characters-light.png" width="420" alt="Characters (light theme)"></a><br><b>Characters (light theme)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-transforms-dark.png"><img src="docs/screenshots/novelmaker-transforms-dark.png" width="420" alt="Transforms"></a><br><b>Transforms</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-languages-dark.png"><img src="docs/screenshots/novelmaker-languages-dark.png" width="420" alt="Languages of the novel"></a><br><b>Languages of the novel</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-audio-dark.png"><img src="docs/screenshots/novelmaker-audio-dark.png" width="420" alt="Audio"></a><br><b>Audio</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-video-dark.png"><img src="docs/screenshots/novelmaker-video-dark.png" width="420" alt="Video"></a><br><b>Video</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/novelmaker-build-dark.png"><img src="docs/screenshots/novelmaker-build-dark.png" width="420" alt="Build"></a><br><b>Build</b></td><td align="center" valign="top"><a href="docs/screenshots/novelmaker-code-dark.png"><img src="docs/screenshots/novelmaker-code-dark.png" width="420" alt="Code, with a colour picker"></a><br><b>Code, with a colour picker</b></td></tr>
</table>

<sub>The screenshots are the app itself with a made-up novel, "Harbour Lights".</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is.

Then open a project you already have (the folder that has a folder `game` in it), make a new one, or press **Try the sample novel** to look around in a short made-up story first. To run your novel, and to have the app know exactly what your version can do, add your Ren'Py folder: **Settings → Ren'Py**. It lists the ones it finds on your PC, whatever the folder is called (`renpy-8.3.3-sdk`, …), or you pick `renpy.exe` yourself.

## What it does

- **Story, three ways:** **Tree** (a picture card for each line, branches for each choice; Shift + mouse wheel zooms, dragging with the middle button moves it anywhere, **Fit** shows the whole width), **Blocks** (one coloured block a line, with lists to pick from) and **Code** (colours, a square of its colour before every colour code with a colour picker behind it, folding, search and replace, suggestions with Ctrl + Space). They are the same file: a change in one shows in the others. Files open in tabs, and **All files as a map** shows how the scripts lead to each other. The code view suggests every name in Ren'Py's documentation that fits where you are, with what goes in its brackets.
- **The scene beside it:** what the reader sees at that line, in your game's own text box, fonts and choice buttons, with its tints (`matrixcolor`), blur and shaders. Change who speaks and what they say, add or remove characters, and set for each how they come in, where they stand and how they leave. **Pop out** opens it in its own window at the game's real size, and it follows along while you write. Side images, speech bubbles, the click-to-continue sign, text shaders and the box of `renpy.input` show too.
- **Characters:** everyone made with `Character()`: name, colour, their pictures and where they speak.
- **Images:** every picture and animation (`image`), played as it moves. Layered pictures (`layeredimage`) show with their looks, ready to try.
- **Values:** every `define`, `default` and `persistent`, and where it is used.
- **Screens:** `screen` menus drawn with your game's own look: the fonts, sizes and colours of `gui.rpy`, and the button and frame pictures of its `gui` folder. Drag a part, change its settings, or add one. **Show it as** tries each `if` of the screen, and **Pop out** works here too. The arrow keys move a part in small steps. **▶** plays the transforms of its parts, so you see where each one ends up. The picture zooms and drags like the tree. A part you drag catches on the middle, the edges and the other parts, and one click lines it up. Ctrl + click picks several parts, to move, line up and space them together. Click a part to see the `gui.rpy` colours, font and size it uses, and change them right there. **Styles** shows the `style` values behind a part, also one-line ones like `style window is default`, and lets you change or add them. Hold Shift and point at a button to see its hover picture, colours, tooltip and movement. **Screenshot**, or F12, saves the picture you see here or in the story as a PNG at the game's real size, in a folder you choose. **Add a part → Mouse area** puts in a `mousearea`, a place that shows another screen while the mouse is in it: drag it, size it by its corner, and hold Shift over it to see that screen come up.
- **Your own keys:** **Settings → Keys** lists what each key does; click one to change it.
- **Transforms:** movements, step by step, tried on a picture of yours, also the ones that run only once or only when pointed at. **Normal**, **On show** and **On hide** are played and edited apart, and one click adds the one that is missing.
- **Audio:** hear every sound and see it as a wave. Keep, cut out, silence or fade a part; make it louder or quieter, faster or slower, let it go round without a jump, put another sound in or lay one over it. Saves as `.ogg` or `.wav`.
- **Video:** play every video picture by picture. Keep a part, cut off the edges, turn it, change its size, speed and sound, fade it, or save one moment as a picture. Saves as `.webm`.
- **Languages:** your novel's `tl` folder as a list: your line on the left, the translation on the right, and what is still missing.
- **Your novel in numbers:** words, reading time, choices and endings, who speaks how much, and the files no script names (in the **Project** menu).
- **Find in all scripts** (Ctrl + Shift + F): every place is listed before anything changes, and **Replace all** is one step back with **Undo**. It can look only at what is read, and leaves your translations alone. Places you untick stay as they are.
- **The dialogue as a file:** everyone's lines or one character's, as text or as a table (`.csv`), for voice actors or to read it through (in the **Project** menu). A corrected table can go back into the scripts: every changed line is shown first.
- **Voice check:** which lines have a voice file, which don't, and which files are missing, character by character (in the **Project** menu).
- **Build:** what goes into the finished game: `build.classify`, `build.archive` and `build.documentation` as lists you change and put in order. For every file it shows where it goes and which rule decided that. Ren'Py's own launcher then makes the game.
- **Your version of Ren'Py:** it reads the version from the project or from your Ren'Py folder and marks what that version can't do yet, with the line. For example, `while` works in the story but never inside a `screen`, and Ren'Py 7 runs Python 2.7.
- **When Ren'Py reports an error:** the app reads Ren'Py's own `traceback.txt` and `errors.txt`, says in plain words what went wrong and opens the line. If you use the assistant, one press asks it about the error.
- **▶ Run** starts the novel with your Ren'Py, **Run from here** starts it at the line you are on, and Ren'Py's own check (lint) can be asked from the list of problems.
- **New projects** from the app's own template, from your own template folder, from GitHub (type `name/project`, or search), or from a `.zip` you have. Programs inside a template (`.exe`, `.bat` and the like) are left out.
- **Ren'Py's documentation** beside your story, searchable: from your Ren'Py folder, or read once from renpy.org when you press the button.
- **Careful with your files:** only the lines you change are written; comments, empty lines and line endings stay. Changes are saved about a second later, **Undo** goes back step by step over all files, and one earlier copy of each changed script, sound and video is kept for each day. If another program changed a file you also changed, the app asks. The pictures of `game/gui` are kept each time one changed; **Earlier copies** brings one, or all of them, back.
- **Several novels at once:** **+** or Ctrl + T opens another tab in the same window, each with its own novel, undo and preview.
- **Saving your way:** a **Save** button, and **Settings → Saving** for when it saves by itself: a moment after each change, every so many minutes, or never. Unsaved text and the list of open novels are kept in the app's own `Settings` folder on this PC; after a crash or a power cut it offers to **Restore** them or **Start new**.
- **Version of your novel:** marks a beta, an alpha or a demo (`1.0.1d`), and can count up by itself (off).
- **✨ Assistant (optional, off):** answers questions about your script and suggests changes. Each change is shown first and checked by the app's own script reader; nothing goes in before you press **Put it in**. Who answers is your pick: **Claude** (your own key, `api.anthropic.com`), **OpenRouter** (your own key, `openrouter.ai`; free models are run by providers that may keep what you send, and the card says so), **Other service** (any OpenAI-compatible address and key you type) or **On this PC** (Ollama at `127.0.0.1:11434`: nothing leaves your computer).
- **AI stays out of sight until you want it.** Settings → **Show AI features** starts off: until you turn it on, nothing is ever sent to an AI.
- **Backup (optional, off):** copies of this app's settings in the places you pick: a folder (OneDrive, Google Drive and Dropbox folders work too), a USB key, or WebDAV / Nextcloud (an address you type). Your keys go in a copy only when you lock it with a password (AES-256-GCM). Your novels aren't in it: keep your own copies of those.
- **Settings → Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB); nothing is sent.
- **Your look:** Light, Dark and AMOLED themes, text size, motion, tray options and *Start with Windows*, all off.
- **App lock (optional, off):** a PIN, a pattern or a password before the app opens, or Windows Hello or a passkey. It hides what's in the app; it doesn't encrypt your files. The PIN itself is never kept, only a slow fingerprint of it.

**Everything starts off.** Every switch in Settings is off the first time you open it, and the app doesn't go online until you press something. The theme follows your device's light / dark setting until you pick one.

## Download and run

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenNovelMaker.exe`** from the [latest release](https://github.com/SirGoldenTaco/agoldennovelmaker-public/releases/latest).
2. Run it. Nothing to install.
3. The file isn't code-signed (that costs money every year), so Windows may say *"Windows protected your PC"*: click **More info → Run anyway**. To be sure the file is really built from this code, see [Checking it yourself](#checking-it-yourself).

The .exe runs from any folder you put it in, and you can move it any time.

## Where it keeps things

- **Your novels** stay where they are. New ones go in `Documents\Ren'Py projects`, or a folder you pick.
- **The app's own things** are in one folder of your Windows account, `C:\Users\<you>\aGolden\aGoldenNovelMaker`:
  - `Settings`: its settings, the projects you opened lately, your AI keys if you add any, its error list, Ren'Py's documentation if you had it read from renpy.org, and what wasn't saved yet when it closed.
  - `Files`: the earlier copies of your scripts, sounds and videos (one a day) and of the pictures in `game/gui` (each time one changed), your own template folder, and Ren'Py's last check.
  - `bin`: a small helper program if the app needs it (checked against its SHA-256 before every start).
- **Keys (your AI keys) are kept encrypted** with Windows' own protection for your account (DPAPI).

## What it touches on your PC

| | |
|---|---|
| **Reads** | The project you open, the Ren'Py folder you add (its version, its documentation and its list of commands), and files you bring in, a corrected dialogue table included. When you press the button to add a Ren'Py folder, it looks for folders with "renpy" in their name beside your project, in Documents, Downloads, Desktop and your own folder, and at the top of your drives and a few usual folders there (such as Games and Program Files). |
| **Writes** | Scripts you change, sounds, videos and pictures you save, and files you bring in, inside the open project; the dialogue file, where you choose; new projects; its own folder above. |
| **Deletes** | Files you remove from a project go to the Recycle Bin, after a question. |
| **Starts** | Your own Ren'Py, when you press **▶ Run**, ask for Ren'Py's check, make a new project (Ren'Py makes its menus) or open its launcher. A novel is a program: only run projects and templates from people you trust. |
| **Notes from aGoldenHub** | While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close**, and `raise.txt`, left by aGoldenHub when you click the app there while it is already open. The app deletes the note and reads nothing from it. Nothing goes online. |
| **Start menu entry** | Windows gets one for the app the first time it shows a notice. At each start the app checks that this entry (and a copy pinned to the taskbar) opens the `.exe` you keep, so its icon and the entry still work after an update. Nothing else in the Start menu is touched. |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list, removed when you turn it off. |
| **Administrator rights** | Not needed. The one exception is **Force close**, below. |

## What it sends over the internet

**By itself:** nothing. The built-in spell checker is off, so no dictionary is downloaded either.

Everything else happens only when you use the feature:

- **Update checks:** `github.com`, when you press *Check for updates*, or each time it opens if you turn on *Check for updates when the app opens* (off). It never installs by itself, unless you turn on *Install right away when I press Check for updates* (off).
- **Templates from GitHub:** the words you search for, or the project you name, go to `api.github.com`; the project is then downloaded from GitHub.
- **Ren'Py's documentation, if you press the button to read it online:** its pages are read from `www.renpy.org` and kept. Searching them happens on your PC.
- **✨ Assistant, when you use it:** your question, the open script, a list of what is in your novel and the parts of Ren'Py's documentation that fit go to the AI you picked: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), the address you typed (Other service), or nowhere off this computer (On this PC, `127.0.0.1:11434`). **Test** and **Refresh** ask that service for its list of models.
- **Backup to WebDAV / Nextcloud (only if you add that place):** the settings copy goes to the address you typed, with the user name and app password you gave.
- **The aGoldenHub card and bar** (Settings → aGoldenHub; the bar is off at first) show other public aGolden apps. They are plain links: nothing is loaded or sent until you click one.

That's the complete list of addresses in the code, with the ones you type yourself. Your novel is never uploaded, except the open script to the AI you picked when you ask the assistant. There's no account, no ads, no analytics and no log server.

## Pop-ups and command windows

Questions and messages are the app's own pop-ups; only picking a file or folder uses Windows' own window. **Pop out** opens one extra window for the preview; it closes with the app. A command window shows only while an update installs (Windows' own command prompt waits for the app to close, puts the new version in place, opens it again and closes itself), and for **Reset the app** / **Uninstall** in the Danger zone.

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run.

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines; nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenNovelMaker.exe -R SirGoldenTaco/agoldennovelmaker-public
  ```
- **SHA-256 and VirusTotal:** every release lists the file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC (Node.js 22):
  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete the app's settings and your AI keys. **Your novels are never touched.**

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows, then tells you where the .exe is.
  The earlier copies of your scripts, pictures, sounds and videos and your template folder stay, unless you tick **Also delete my saved files** (unticked at first).

**By hand:** close it (also from the tray), delete `aGoldenNovelMaker.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenNovelMaker`.
If you turned on *Start with Windows*, turn it off first.

## Notes

- Still a young app. Keep a copy of your project (or use Git) before you try it on a novel you care about.
- Scenes and screens are drawn by this app, close to Ren'Py but not by Ren'Py itself: **▶ Run** shows the real thing. Screens that Python code builds while the novel runs can't be drawn; they stay as code.
- Videos that only Ren'Py can play (such as `.avi` and `.mpg`) are listed, but can't be shown or changed here.
- There is no Linux, Mac or phone version yet.
- The code editor inside is [CodeMirror 5](https://codemirror.net/5/) (MIT licence, see `web/vendor/codemirror-LICENSE.txt`). [Tuesday JS](https://kirill-live.itch.io/tuesday-js) by Kirill Live showed how good a story tree is; none of its code is in here.
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before.

## Licence

[MIT](LICENSE).

## About

A visual novel maker for Ren'Py on Windows: story tree, blocks and code, scenes, characters, screens, transforms, sounds, videos, build rules and translations. It edits your own .rpy scripts. No account, no tracking.
