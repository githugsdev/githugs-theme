/*
  GITHUGS THEME VERSIONS
  Made by githugs

  Dark, soft, or light. Runs first so the page never flashes the wrong one

  PICK
  SPILL
  SWITCH
*/


/* ==================== PICK ==================== */

const root = document.documentElement;
const deviceDark = matchMedia("(prefers-color-scheme: dark)");

// Goes with the device until you pick one
function version() {
  let saved = null;
  try { saved = localStorage.getItem("githugs-version"); } catch {}
  if (["dark", "soft", "light"].includes(saved)) return saved;
  return deviceDark.matches ? "dark" : "light";
}

function wear(name) {
  root.dataset.version = name;
  const page = getComputedStyle(root).getPropertyValue("--background").trim();
  if (page) document.querySelector('meta[name="theme-color"]').content = page;
  document.dispatchEvent(new Event("version"));
}

root.dataset.version = version();

// Hides the big stuff until the GSAP is ready so you don't see it twice
if (matchMedia("(prefers-reduced-motion: no-preference)").matches) root.classList.add("waiting");


/* ==================== SPILL ==================== */

// The new colors spill out from the button you pressed
function spill(name, button) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return wear(name);

  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.startViewTransition(() => wear(name)).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => {});
}


/* ==================== SWITCH ==================== */

addEventListener("DOMContentLoaded", () => {
  const versions = document.getElementById("versions");
  const mark = () => { versions.querySelector(`[value="${root.dataset.version}"]`).checked = true; };

  versions.addEventListener("change", ({ target }) => {
    try { localStorage.setItem("githugs-version", target.value); } catch {}
    spill(target.value, target.parentElement);
  });

  deviceDark.addEventListener("change", () => { wear(version()); mark(); });

  wear(version());
  mark();
});
