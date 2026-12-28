/*
  GITHUGS THEME STARS
  Made by githugs

  Puts the GitHub star count in the bar once there's enough to show off
*/

const ENOUGH = 10;

fetch("https://api.github.com/repos/githugsdev/githugs-theme")
  .then((answer) => answer.json())
  .then(({ stargazers_count: count }) => {
    if (!(count >= ENOUGH)) return;
    const link = document.getElementById("stars");
    link.querySelector("span").textContent = count < 1000 ? count : `${(count / 1000).toFixed(1)}k`;
    link.setAttribute("aria-label", `See it on GitHub, ${count} stars`);
  })
  .catch(() => {});
