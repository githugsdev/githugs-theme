# GitHugs theme

Near black with neon and purple. The light version is soft pink with purple. One palette you can use anywhere.

## Get it

| App | Folder |
| --- | --- |
| Chrome, Brave, and Edge | [chrome](chrome) |
| Firefox | [firefox](firefox) |
| VS Code | [vscode](vscode) |
| Jellyfin | [jellyfin](jellyfin) |

## Chrome, Brave, and Edge

1. Download this repo and unzip it.
2. Go to `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick `chrome/dark` or `chrome/light`.

Keep the folder where it is or the theme goes away. To go back, open Settings then Appearance and reset the theme.

## Firefox

1. Download this repo and unzip it.
2. Go to `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and pick `firefox/manifest.json`.

Firefox takes it off when you restart because it only keeps add-ons that Mozilla has signed. It switches between light and dark with your computer.

## VS Code

The steps and what each color means are in [vscode/README.md](vscode/README.md).

## Jellyfin

1. Pick the **Dark** theme in your Display settings. This goes on top of it.
2. Go to Dashboard then Branding and paste [githugs.css](jellyfin/githugs.css) into **Custom CSS**.
3. Save and refresh.

Want your own name where the logo goes? Paste [logo.css](jellyfin/logo.css) under it and change the word.

## The palette

| Name | Dark | Light | What it's for |
| --- | --- | --- | --- |
| Background | `#0a0a0a` | `#fff8fc` | The page behind everything |
| Surface | `#1c1922` | `#ffffff` | Toolbars, cards, and menus |
| Raised | `#2b2634` | `#f1e4f4` | Hover and selected rows |
| Line | `#6f667f` | `#8b7a9e` | Borders |
| Text | `#ededed` | `#2b2240` | Main text |
| Dim | `#a8a8a8` | `#655879` | Quieter text and punctuation |
| Comment | `#9087a3` | `#7b6a92` | Comments |
| Neon | `#d4ff00` | `#d4ff00` | The main color. Buttons and highlights |
| Lime | `#d4ff00` | `#4a6300` | Functions. Neon you can read on a light page |
| Purple | `#b79cff` | `#6b2fc4` | Links, focus, and control flow |
| Pink | `#ff8ac6` | `#b0186f` | Declarations |
| Red | `#ff7a85` | `#b3203a` | Errors and operators |
| Orange | `#ffb066` | `#964500` | Warnings, numbers, and constants |
| Yellow | `#ffe99a` | `#7a5c00` | Parameters and attributes |
| Mint | `#6ff0c0` | `#0b6b52` | Strings and success |
| Aqua | `#3fd6e0` | `#00687d` | Properties and keys |
| Blue | `#7cc7ff` | `#1262a8` | Types and info |

The same colors are in [palette.json](palette.json).

Two rules keep it easy to read:

- Neon is a text color in dark mode. In light mode it's only a background and the text on it is `#2b2240`. Use lime for text there.
- Every text color passes WCAG AA on the background and surface colors.

## Bring it to another app

Please do. [CONTRIBUTING.md](CONTRIBUTING.md) shows how.

## Support

If you like it you can [support this project](https://ko-fi.com/githugs).

## License

[MIT](LICENSE). Use it, change it, and share it.

The heart icon is from [Phosphor](https://phosphoricons.com). It has its own MIT license and a copy sits next to the icon in each folder. The Jellyfin theme loads Atkinson Hyperlegible Next and Bricolage Grotesque from Bunny Fonts. Both are free under the SIL Open Font License.
