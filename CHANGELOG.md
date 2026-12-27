# What changed in aGoldenNovelMaker

Newest first. Each release on GitHub also lists the files changed since the one before.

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
