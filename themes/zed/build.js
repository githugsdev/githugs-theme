/*
  GITHUGS FOR ZED
  Made by githugs

  Makes themes/githugs.json from palette.json. Run it with node build.js

  CODE COLORS
  EDITOR COLORS
  BUILD
*/

const fs = require("node:fs");
const path = require("node:path");

const palette = require("../../design/palette.json");

// How see through a color is, from 0 to 1
const see = (color, amount) =>
  color + Math.round(amount * 255).toString(16).padStart(2, "0");

/* ==================== CODE COLORS ==================== */

// The names are Zed's. The colors match the VS Code theme
const code = (c) => ({
  ...paint(c.comment, ["comment", "comment.doc"], { font_style: "italic" }),
  ...paint(c.text, ["variable", "primary", "embedded"]),
  ...paint(c.dim, ["punctuation", "punctuation.bracket", "punctuation.delimiter", "operator"]),

  // Declarations are neon and the words that move things around are purple
  ...paint(c.lime, ["keyword", "keyword.declaration", "keyword.definition", "keyword.function", "keyword.modifier", "keyword.type", "tag", "tag.doctype"]),
  ...paint(c.purple, ["keyword.control", "keyword.conditional", "keyword.coroutine", "keyword.exception", "keyword.import", "keyword.export", "keyword.operator", "keyword.repeat", "keyword.return", "preproc", "punctuation.special", "punctuation.list_marker", "function.decorator", "label"]),

  ...paint(c.blue, ["function", "function.method", "function.builtin", "function.special", "constructor", "selector.class"]),
  ...paint(c.pink, ["type", "type.builtin", "type.class", "type.interface", "enum", "namespace", "module", "tag.component"]),
  ...paint(c.yellow, ["attribute", "variable.parameter", "string.regex"]),
  ...paint(c.aqua, ["property", "property.json_key", "variable.member"]),
  ...paint(c.mint, ["string", "string.doc", "text.literal"]),
  ...paint(c.orange, ["number", "boolean", "constant", "constant.builtin", "variant", "string.special", "string.special.symbol", "variable.special", "variable.builtin", "selector.id"]),
  ...paint(c.orange, ["string.escape"], { font_weight: 700 }),
  ...paint(c.purple, ["selector", "selector.pseudo"]),

  // Markdown
  ...paint(c.lime, ["title"], { font_weight: 700 }),
  ...paint(c.yellow, ["emphasis"], { font_style: "italic" }),
  ...paint(c.pink, ["emphasis.strong"], { font_weight: 700 }),
  ...paint(c.purple, ["link_text"]),
  ...paint(c.blue, ["link_uri"]),

  // Things Zed says to you
  ...paint(c.comment, ["hint", "predictive"], { font_style: "italic" }),
  ...paint(c.mint, ["diff.plus"]),
  ...paint(c.red, ["diff.minus"]),
});

function paint(color, names, style = {}) {
  return Object.fromEntries(names.map((name) => [name, { color, ...style }]));
}

/* ==================== EDITOR COLORS ==================== */

const editor = (c, dark) => {
  const main = dark ? c.neon : c.purple;

  return {
    accents: [main, c.purple, c.pink, c.aqua, c.orange, c.mint, c.blue, c.yellow],

    // The frame around everything
    background: c.background,
    "surface.background": c.surface,
    "elevated_surface.background": c.surface,
    "title_bar.background": c.background,
    "title_bar.inactive_background": c.background,
    "status_bar.background": c.background,
    "toolbar.background": c.background,
    "tab_bar.background": c.background,
    "tab.active_background": c.surface,
    "tab.inactive_background": c.background,
    "panel.background": c.background,
    "panel.focused_border": c.purple,
    "panel.indent_guide": c.raised,
    "panel.indent_guide_active": c.line,
    "panel.indent_guide_hover": c.purple,
    "pane.focused_border": c.purple,
    "pane_group.border": c.raised,
    "drop_target.background": see(c.purple, 0.3),
    border: c.raised,
    "border.variant": c.raised,
    "border.focused": c.purple,
    "border.selected": c.purple,
    "border.disabled": c.raised,
    "border.transparent": "#00000000",

    // Buttons and lists
    "element.background": c.raised,
    "element.hover": see(c.line, 0.4),
    "element.active": see(c.line, 0.55),
    "element.selected": see(c.line, 0.4),
    "element.disabled": c.surface,
    "ghost_element.background": "#00000000",
    "ghost_element.hover": see(c.raised, 0.7),
    "ghost_element.active": c.raised,
    "ghost_element.selected": c.raised,
    "ghost_element.disabled": c.surface,

    // Words and icons
    text: c.text,
    "text.muted": c.dim,
    "text.placeholder": c.dim,
    "text.disabled": c.comment,
    "text.accent": main,
    icon: c.text,
    "icon.muted": c.dim,
    "icon.placeholder": c.dim,
    "icon.disabled": c.comment,
    "icon.accent": main,
    "link_text.hover": c.purple,

    // Where you write
    "editor.background": c.background,
    "editor.foreground": c.text,
    "editor.gutter.background": c.background,
    "editor.subheader.background": c.surface,
    "editor.active_line.background": see(c.raised, 0.45),
    "editor.highlighted_line.background": see(c.purple, 0.2),
    "editor.line_number": c.comment,
    "editor.active_line_number": main,
    "editor.invisible": c.line,
    "editor.wrap_guide": c.raised,
    "editor.active_wrap_guide": c.line,
    "editor.indent_guide": c.raised,
    "editor.indent_guide_active": c.line,
    "editor.document_highlight.read_background": see(c.purple, 0.22),
    "editor.document_highlight.write_background": see(c.pink, 0.22),
    "editor.document_highlight.bracket_background": see(c.purple, 0.3),
    "search.match_background": see(c.orange, 0.35),
    "scrollbar.thumb.background": see(c.line, 0.35),
    "scrollbar.thumb.hover_background": see(c.line, 0.6),
    "scrollbar.thumb.border": "#00000000",
    "scrollbar.track.background": "#00000000",
    "scrollbar.track.border": "#00000000",

    // Good, bad, and git
    ...status(c, { created: "mint", success: "mint", modified: "blue", renamed: "aqua", info: "blue", warning: "orange", conflict: "orange", error: "red", deleted: "red", hint: "purple", predictive: "comment", hidden: "comment", ignored: "comment", unreachable: "comment" }),

    ...terminal(c, dark),

    // Your cursor and the people you're working with
    players: [main, c.pink, c.aqua, c.orange, c.mint, c.blue, c.yellow, c.red].map((color, index) => ({
      cursor: color,
      background: color,
      selection: see(index ? color : c.purple, 0.3),
    })),

    syntax: code(c),
  };
};

function status(c, names) {
  return Object.fromEntries(
    Object.entries(names).flatMap(([name, color]) => [
      [name, c[color]],
      [`${name}.background`, see(c[color], 0.15)],
      [`${name}.border`, see(c[color], 0.5)],
    ]),
  );
}

// Same order as the Mac Terminal theme. A pale page needs its black and white swapped
function terminal(c, dark) {
  const names = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
  const regular = [dark ? c.raised : c.text, c.red, c.mint, c.yellow, c.blue, c.purple, c.aqua, dark ? c.text : c.dim];
  const bright = [c.comment, c.orange, c.lime, c.yellow, c.blue, c.pink, c.aqua, c.text];

  return {
    "terminal.background": c.background,
    "terminal.ansi.background": c.background,
    "terminal.foreground": c.text,
    "terminal.bright_foreground": c.text,
    "terminal.dim_foreground": c.dim,
    ...Object.fromEntries(
      names.flatMap((name, index) => [
        [`terminal.ansi.${name}`, regular[index]],
        [`terminal.ansi.bright_${name}`, bright[index]],
        [`terminal.ansi.dim_${name}`, see(regular[index], 0.7)],
      ]),
    ),
  };
}

/* ==================== BUILD ==================== */

const VERSIONS = { dark: "GitHugs Dark", soft: "GitHugs Soft", light: "GitHugs Light" };

const family = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "GitHugs",
  author: "GitHugs",
  themes: Object.entries(VERSIONS).map(([version, name]) => {
    const isDark = version !== "light";
    return { name, appearance: isDark ? "dark" : "light", style: editor(palette[version], isDark) };
  }),
};

fs.writeFileSync(path.join(__dirname, "themes/githugs.json"), `${JSON.stringify(family, null, 2)}\n`);
