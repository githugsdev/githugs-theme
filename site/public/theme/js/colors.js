/*
  GITHUGS THEME COLORS
  Made by githugs

  Makes the color list from palette.json so there's only one place to change them

  PAGE
  LIST
  COPY
*/


/* ==================== PAGE ==================== */

const list = document.getElementById("colors");
const find = document.getElementById("find");
const note = document.getElementById("note");

const ORDER = ["neon", "lime", "purple", "pink", "red", "orange", "yellow", "mint", "aqua", "blue", "text", "dim", "comment", "background", "surface", "raised", "line"];

let palette;


/* ==================== LIST ==================== */

const big = (word) => word[0].toUpperCase() + word.slice(1);

function named(key) {
  const light = document.documentElement.dataset.version === "light";
  return {
    name: (light && palette.lightNames[key]) || palette.names[key] || big(key),
    common: (light && palette.lightCommon[key]) || palette.common[key] || "",
  };
}

function row(key) {
  const hex = palette[document.documentElement.dataset.version][key];
  const { name, common } = named(key);

  const item = document.createElement("li");
  item.innerHTML = `
    <button type="button">
      <svg class="dot" viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" rx="12"/></svg>
      <span><b></b><small></small></span>
      <svg class="mark" aria-hidden="true"><use href="#copy"/></svg>
    </button>`;

  item.querySelector(".dot").setAttribute("fill", hex);
  item.querySelector("b").textContent = name;
  item.querySelector("small").textContent = [common, hex].filter(Boolean).join(" · ");
  item.querySelector("button").setAttribute("aria-label", `Copy ${[name, common, hex].filter(Boolean).join(", ")}`);
  item.querySelector("button").addEventListener("click", ({ currentTarget }) => copy(currentTarget, name, hex));
  return item;
}

function draw() {
  if (!palette) return;
  const colors = palette[document.documentElement.dataset.version];
  const words = find.value.trim().toLowerCase();

  const keys = ORDER.filter((key) => {
    if (key === "lime" && colors.lime === colors.neon) return false;
    const { name, common } = named(key);
    return `${key} ${name} ${common} ${colors[key]}`.toLowerCase().includes(words);
  });

  list.replaceChildren(...keys.map(row));
  note.textContent = keys.length ? "" : "I don't have that one.";
}

find.addEventListener("input", draw);
document.addEventListener("version", draw);

fetch("/theme/palette.json")
  .then((answer) => answer.json())
  .then((json) => { palette = json; draw(); document.dispatchEvent(new Event("colors")); })
  .catch(() => { note.textContent = "The colors didn't load. Try refreshing."; });


/* ==================== COPY ==================== */

async function copy(button, name, hex) {
  try {
    await navigator.clipboard.writeText(hex);
  } catch {
    note.textContent = `Couldn't copy it. It's ${hex}`;
    return;
  }
  const mark = button.querySelector("use");
  mark.setAttribute("href", "#check");
  note.textContent = `Copied ${name} ${hex}`;
  document.dispatchEvent(new CustomEvent("copied", { detail: { button, hex } }));
  setTimeout(() => mark.setAttribute("href", "#copy"), 1500);
}
