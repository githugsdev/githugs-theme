# GitHugs for VS Code

Near black with neon and purple. Every part of your code gets its own color.

- **GitHugs Dark:** bright on near black
- **GitHugs Soft:** the same colors turned down
- **GitHugs Light:** purple and pink on a soft white

| Color | What it's for |
| --- | --- |
| Neon | Declarations like `const`, `class`, and `async`. HTML tags too |
| Purple | Control flow and imports like `if`, `return`, and `from` |
| Blue | Functions and CSS classes |
| Pink | Classes and types |
| Yellow | Parameters and HTML attributes |
| Aqua | Properties and keys |
| Mint | Strings |
| Orange | Numbers, true and false, and `this` |
| Gray | Symbols and punctuation |
| Gray italic | Comments |
| Red | Mistakes |

Brackets that match get the same color too. The terminal, Git, and debugging colors are all in here.

## Install it

Download the repo and run this inside the `vscode` folder:

```
npx @vscode/vsce package --out githugs-theme.vsix && code --install-extension githugs-theme.vsix
```

Then press Cmd+K Cmd+T (Ctrl+K Ctrl+T on Windows and Linux) and pick **GitHugs Dark**, **GitHugs Soft**, or **GitHugs Light**.

## Change a color

The colors come from `palette.json` in the main folder. `build.js` decides what gets which one. Run `node build.js` after you change either.
