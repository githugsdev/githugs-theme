# GitHugs for VS Code

Near black with neon and purple. Every part of your code gets its own color.

- **GitHugs Dark:** bright on near black
- **GitHugs Soft:** the same colors turned down
- **GitHugs Light:** purple and pink on a soft white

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

## Install it

Download the repo and run this inside the `vscode` folder:

```
npx @vscode/vsce package --out githugs-theme.vsix && code --install-extension githugs-theme.vsix
```

Then press Cmd+K Cmd+T (Ctrl+K Ctrl+T on Windows and Linux) and pick **GitHugs Dark**, **GitHugs Soft**, or **GitHugs Light**.

## Update it

Download the repo again and run the same command with `--force` on the end. Then press Cmd+Shift+P (Ctrl+Shift+P on Windows and Linux) and run **Developer: Reload Window**.

## Change a color

The colors come from `palette.json` in the main folder. `build.js` decides what gets which one. Run `node build.js` after you change either.
