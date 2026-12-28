# The palette

Dark is the main one. Soft is the same colors turned down for long days, so far only in VS Code.

| Name | In the files | Dark | Soft | Light | What it's for |
| --- | --- | --- | --- | --- | --- |
| Blackout (black), or Cotton (pale pink) in light | `background` | `#0a0a0a` | `#131118` | `#fff8fc` | The page behind everything |
| Surface | `surface` | `#1c1922` | `#1f1b27` | `#ffffff` | Toolbars, cards, and menus |
| Raised | `raised` | `#2b2634` | `#2c2736` | `#f1e4f4` | Hover and selected rows |
| Line | `line` | `#6f667f` | `#6f667f` | `#8b7a9e` | Borders |
| Moonlight (off white), or Midnight (dark purple) in light | `text` | `#ededed` | `#dcd8e3` | `#2b2240` | Main text |
| Dim | `dim` | `#a8a8a8` | `#9a93a5` | `#655879` | Quieter text and symbols |
| Static (gray) | `comment` | `#8b8494` | `#8d859b` | `#7b6a92` | Comments |
| Neon (neon green) | `neon` | `#d8f54b` | `#cde46f` | `#d8f54b` | The main color. Buttons and highlights |
| Lime (lime green) | `lime` | `#d8f54b` | `#cde46f` | `#4a6300` | Declarations. Neon you can read on a light page |
| Orchid (purple) | `purple` | `#cd9afc` | `#c8abe8` | `#6b2fc4` | Links, focus, and control flow |
| Bubblegum (pink) | `pink` | `#f988cd` | `#dfa3c6` | `#a3189b` | Types |
| Taillight (red) | `red` | `#ff6178` | `#ee8f8f` | `#b81f2b` | Errors |
| Ember (orange) | `orange` | `#ff9e4f` | `#e5a87c` | `#9a4300` | Warnings, numbers, and constants |
| Porch Light (yellow) | `yellow` | `#ffdf7e` | `#e0cd98` | `#7a5c00` | Parameters and attributes |
| Mint (mint green) | `mint` | `#5fe0b0` | `#8fcfb2` | `#0b6b52` | Strings and success |
| Lagoon (cyan) | `aqua` | `#8af3f2` | `#78c0c9` | `#00687d` | Properties and keys |
| Skyline (blue) | `blue` | `#6fb1ff` | `#8fb8e8` | `#1259b8` | Functions and info |

The same colors are in [palette.json](palette.json).

Two rules keep it easy to read:

- Neon is a text color in dark mode. In light mode it's only a background and the text on it is `#2b2240`. Use lime for text there.
- Every text color passes WCAG AA on the background and surface colors.
