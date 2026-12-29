# GitHugs for VS Code

Neon green and orchid purple in the dark. Bubblegum pink when the lights are on. Every part of your code gets its own color.

- **GitHugs Dark:** the lights are off and the neon is on
- **GitHugs Soft:** the same colors on a dimmer
- **GitHugs Light:** bubblegum pink and purple with the lights on

| Color | What it's for |
| --- | --- |
| Neon (neon green) | Declarations like `const`, `class`, and `async`. HTML tags too |
| Orchid (purple) | Control flow and imports like `if`, `return`, and `from` |
| Skyline (blue) | Functions and CSS classes |
| Bubblegum (pink) | Classes and types |
| Porch Light (yellow) | Parameters and HTML attributes |
| Lagoon (cyan) | Properties and keys |
| Mint (mint green) | Strings |
| Ember (orange) | Numbers, true and false, and `this` |
| Dim | Symbols and punctuation |
| Static (gray), in italics | Comments |
| Taillight (red) | Mistakes |

Brackets that match get the same color too. The terminal, Git, and debugging colors are all in here.

The steps to install it are in [install.md](install.md).

## Change a color

The colors come from `design/palette.json` in the main folder. `build.js` decides what gets which one. Run `node build.js` after you change either.
