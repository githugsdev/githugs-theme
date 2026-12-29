/*
  GITHUGS FOR SUBLIME TEXT
  Made by githugs

  Takes the code colors from the VS Code theme so they always match.
  Run it with node build.js after you build that one

  EDITOR COLORS
  CODE COLORS
  BUILD
*/

const fs = require("node:fs");
const path = require("node:path");

const palette = require("../../design/palette.json");

/* ==================== EDITOR COLORS ==================== */

const see = (color, amount) => `color(var(${color}) alpha(${amount}))`;

const editor = (main) => ({
  background: "var(background)",
  foreground: "var(text)",
  accent: main,
  caret: main,
  block_caret: main,
  line_highlight: see("raised", 0.55),
  invisibles: "var(line)",
  selection: see("purple", 0.3),
  selection_border: "var(purple)",
  inactive_selection: see("purple", 0.18),
  selection_corner_style: "round",
  highlight: "var(orange)",
  find_highlight: "var(orange)",
  find_highlight_foreground: "var(background)",
  misspelling: "var(red)",
  gutter: "var(background)",
  gutter_foreground: "var(comment)",
  gutter_foreground_highlight: main,
  guide: "var(raised)",
  active_guide: "var(line)",
  stack_guide: "var(raised)",
  brackets_options: "underline",
  brackets_foreground: "var(purple)",
  bracket_contents_options: "underline",
  bracket_contents_foreground: "var(purple)",
  tags_options: "stippled_underline",
  tags_foreground: "var(purple)",
  line_diff_added: "var(mint)",
  line_diff_modified: "var(blue)",
  line_diff_deleted: "var(red)",
});

/* ==================== CODE COLORS ==================== */

// Sublime can't cross words out so those go without it
const code = (tokens) =>
  tokens.map(({ name, scope, settings: { foreground, fontStyle } }) => ({
    name,
    scope: scope.join(", "),
    foreground,
    font_style: fontStyle.replace("strikethrough", ""),
  }));

/* ==================== BUILD ==================== */

const VERSIONS = { dark: "GitHugs Dark", soft: "GitHugs Soft", light: "GitHugs Light" };

for (const [version, name] of Object.entries(VERSIONS)) {
  const { tokenColors } = require(`../vscode/themes/githugs-${version}.json`);
  const scheme = {
    name,
    author: "GitHugs",
    variables: palette[version],
    globals: editor(version === "light" ? "var(purple)" : "var(neon)"),
    rules: code(tokenColors),
  };
  fs.writeFileSync(path.join(__dirname, `${name}.sublime-color-scheme`), `${JSON.stringify(scheme, null, 2)}\n`);
}
