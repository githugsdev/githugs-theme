# GitHugs for VS Code

Near black with neon and purple. The light one is soft pink with purple. Every part of your code gets its own color.

| Color | What it's for |
| --- | --- |
| Pink | Declarations like `const`, `class`, and `async` |
| Purple | Control flow and imports like `if`, `return`, and `from` |
| Lime | Functions |
| Blue | Classes and types |
| Yellow | Parameters and HTML attributes |
| Aqua | Properties and keys |
| Mint | Strings |
| Orange | Numbers, true and false, and `this` |
| Red | Operators and mistakes |
| Gray | Punctuation |
| Gray purple | Comments |

Brackets that match get the same color too. The terminal, Git, and debugging colors are all in here.

## Install it

Download the repo and run this inside the `vscode` folder:

```
npx @vscode/vsce package --out githugs-theme.vsix && code --install-extension githugs-theme.vsix
```

Then press Cmd+K Cmd+T (Ctrl+K Ctrl+T on Windows and Linux) and pick **GitHugs Dark** or **GitHugs Light**.

## Change a color

The colors come from `palette.json` in the main folder. `build.js` decides what gets which one. Run `node build.js` after you change either.
