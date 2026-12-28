# GitHugs theme

Near black with neon and purple. The light version is soft pink with purple. One palette you can use anywhere.

See it at [githugs.dev/theme](https://githugs.dev/theme). That page is in the [site](site) folder.

## Get it

| App | Folder |
| --- | --- |
| Chrome, Brave, and Edge | [chrome](chrome) |
| Firefox | [firefox](firefox) |
| VS Code | [vscode](vscode) |
| Mac Terminal | [terminal](terminal) |
| Raspberry Pi terminal | [raspberry-pi](raspberry-pi) |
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

## Mac Terminal

1. Download this repo and unzip it.
2. Open Terminal, press Cmd+comma, and click **Profiles**.
3. Click the circle with the three dots at the bottom of the list and pick **Import**.
4. Open the `terminal` folder and pick a version.
5. Click **Default** so new windows use it.

## Raspberry Pi terminal

This is for LXTerminal, the one that comes with Raspberry Pi OS. Run this on your Pi:

```
curl -fsSL https://githugs.dev/theme/pi.sh | bash
```

Then close every terminal window and open a new one. Put `-s soft` or `-s light` at the end for the other versions. `-s undo` puts your old colors back. [Read the script](raspberry-pi/githugs.sh) before you run it if you want to see what it does.

## Jellyfin

1. Pick the **Dark** theme in your Display settings. This goes on top of it.
2. Go to Dashboard then Branding and paste [githugs.css](jellyfin/githugs.css) into **Custom CSS**.
3. Save and refresh.

To put your own name where the logo goes paste [logo.css](jellyfin/logo.css) under it and change the word.

## The palette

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

## Bring it to another app

Please do. [CONTRIBUTING.md](CONTRIBUTING.md) shows how.

## Support

If you like it you can [support this project](https://ko-fi.com/githugs).

## License

[MIT](LICENSE). Use it, change it, and share it.

The heart icon is from [Phosphor](https://phosphoricons.com). It has its own MIT license and a copy sits next to the icon in each folder. The Jellyfin theme loads Atkinson Hyperlegible Next and Bricolage Grotesque from Bunny Fonts. Both are free under the SIL Open Font License.

The site uses [GSAP](https://gsap.com) for the motion. It's free to use under its [own license](https://gsap.com/standard-license), so the files in `site/public/theme/js/gsap` aren't covered by mine.
