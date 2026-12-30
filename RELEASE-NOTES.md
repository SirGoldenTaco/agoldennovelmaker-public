## What changed

The story picture shows more of what Ren'Py's documentation describes:

- **Side images.** The one with the most of the character's looks is picked, as in the game, and looks are remembered for someone who isn't on screen. `config.side_image_tag` and `config.side_image_only_not_showing` count too.
- **Speech bubbles** (`kind=bubble`): with your own bubble screen, `bubble.properties` and `bubble.expand_area`, at the places you gave them in the game (`bubble.json`).
- **The click-to-continue sign** (`ctc`): right after the words, at its own place, in your say screen, or your own `ctc` screen.
- **`renpy.input`**: a line that asks for something shows your input screen, with its question and default.
- **Text shaders**: `wave`, `jitter`, `offset`, `texture` and `linetexture`, from `{shader=...}`, a style's `textshader` or `config.default_textshader`.
- **Pictures**: `AlphaMask`, `Tile`, `SnowBlossom` (falling pictures) and `At` with your transforms. `FontGroup` uses each font for its own letters.
- **Fixed: `image side ...` lines** were read without the word "side", so those pictures were listed under the character and never shown beside the text.
- **Fixed: `area`** puts a part of a screen at its top left corner, also when its style lines it up elsewhere.
