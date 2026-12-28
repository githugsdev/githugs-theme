# VS Code

Comes in dark, soft, and light. You need [Node](https://nodejs.org) for this one.

1. Open this folder in your terminal.
2. Run this:

   ```
   npx @vscode/vsce package --out githugs-theme.vsix && code --install-extension githugs-theme.vsix
   ```

3. Press Cmd+K Cmd+T (Ctrl+K Ctrl+T on Windows and Linux) and pick **GitHugs Dark**, **GitHugs Soft**, or **GitHugs Light**.

## Update it

Download GitHugs theme again and run the same command with `--force` on the end. Then press Cmd+Shift+P (Ctrl+Shift+P on Windows and Linux) and run **Developer: Reload Window**.
