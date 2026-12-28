/*
  GITHUGS THEME MOTION
  Made by githugs

  All the GSAP is in here. The page works fine without it

  TITLE
  TILES
  CODE
  SCROLLING
  COPYING
*/

gsap.registerPlugin(ScrollTrigger, SplitText);

// GSAP takes over from here. version.js put this on
document.documentElement.classList.remove("waiting");

// If your device asks for less motion then none of this runs
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", (context) => {
  const color = (name) => getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
  const RAINBOW = ["neon", "mint", "aqua", "blue", "purple", "pink", "red", "orange", "yellow"];


  /* ==================== TITLE ==================== */

  // Each letter tries on a color before it settles
  const title = document.querySelector("h1");
  gsap.set(title, { autoAlpha: 0 });

  document.fonts.ready.then(() => context.add(() => {
    const split = SplitText.create(title, { type: "words,chars" });
    gsap.set(title, { autoAlpha: 1 });
    gsap.timeline({ onComplete: () => split.revert() })
      .from(split.chars, { yPercent: 80, rotation: 8, autoAlpha: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.04 })
      .from(split.chars, { color: (i) => color(RAINBOW[i % RAINBOW.length]), duration: 0.8, ease: "power2.in", stagger: 0.04 }, 0);
  }));


  /* ==================== TILES ==================== */

  const box = document.getElementById("tiles");
  const tiles = [...box.children];
  const insides = tiles.map((tile) => tile.firstElementChild);

  gsap.from(insides, { y: -60, scale: 0, duration: 0.9, delay: 0.2, ease: "back.out(1.8)", stagger: { each: 0.05, from: "random" } });

  // Group hug
  function hug({ target }) {
    const hugged = target.closest("#tiles span");
    if (!hugged) return;
    gsap.killTweensOf(tiles);
    gsap.set(tiles, { x: 0, y: 0, rotation: 0, scale: 1 });
    const home = tiles.map((tile) => tile.getBoundingClientRect());
    const at = hugged.getBoundingClientRect();
    const pull = (side) => (i) => (at[side] - home[i][side]) * 0.55;

    gsap.timeline()
      .to(tiles, { x: pull("left"), y: pull("top"), rotation: () => gsap.utils.random(-14, 14), duration: 0.35, ease: "power3.in" })
      .to(tiles, { scale: 0.92, duration: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut" })
      .to(tiles, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.1, ease: "elastic.out(1, 0.5)", stagger: { each: 0.015, from: tiles.indexOf(hugged) } });
  }

  box.addEventListener("click", hug);


  /* ==================== CODE ==================== */

  // Starts plain and the theme paints it in
  gsap.from("pre i", {
    color: () => color("text"),
    duration: 0.4,
    stagger: 0.05,
    clearProps: "color",
    scrollTrigger: { trigger: "pre", start: "top 75%", once: true },
  });


  /* ==================== SCROLLING ==================== */

  gsap.to("#stripe", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  gsap.utils.toArray("h2, details").forEach((piece) => {
    gsap.from(piece, { y: 36, autoAlpha: 0, duration: 0.7, ease: "power3.out", clearProps: "all", scrollTrigger: { trigger: piece, start: "top 92%", once: true } });
  });

  const popColors = () => {
    gsap.from("#colors .dot", { scale: 0, rotation: -60, transformOrigin: "center", duration: 0.7, ease: "back.out(2)", stagger: 0.04, clearProps: "all", scrollTrigger: { trigger: "#colors", start: "top 85%", once: true } });
    ScrollTrigger.refresh();
  };
  const ready = () => context.add(popColors);
  if (document.querySelector("#colors li")) ready();
  else document.addEventListener("colors", ready, { once: true });


  /* ==================== COPYING ==================== */

  // Little bits of the color you copied
  function pop({ detail: { button, hex } }) {
    const { left, top, width, height } = button.querySelector(".dot").getBoundingClientRect();
    const bits = Array.from({ length: 14 }, () => {
      const bit = document.createElement("i");
      bit.className = "bit";
      document.body.append(bit);
      return bit;
    });
    gsap.set(bits, { background: hex, left: left + width / 2 - 6, top: top + height / 2 - 6 });
    gsap.to(bits, {
      x: () => gsap.utils.random(-90, 90),
      y: () => gsap.utils.random(-110, 40),
      rotation: () => gsap.utils.random(-200, 200),
      scale: 0,
      duration: 0.9,
      ease: "power2.out",
      onComplete: () => bits.forEach((bit) => bit.remove()),
    });
    gsap.fromTo(button.querySelector(".dot"), { scale: 0.8 }, { scale: 1, transformOrigin: "center", duration: 0.7, ease: "elastic.out(1, 0.4)", clearProps: "all" });
  }

  document.addEventListener("copied", pop);

  return () => {
    box.removeEventListener("click", hug);
    document.removeEventListener("copied", pop);
  };
});
