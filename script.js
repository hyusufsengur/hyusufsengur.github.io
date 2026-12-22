"use strict";

const menu = document.querySelector(".menu");
const links = document.querySelectorAll("nav a");
const mobile = matchMedia("(max-width: 46rem)");

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}

function updateMenu() {
  menu.hidden = !mobile.matches;
  closeMenu();
}

function markSection() {
  const section = location.hash === "#top" ? "#about" : location.hash || "#about";
  for (const link of links) {
    if (link.hash === section) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) closeMenu();
});
mobile.addEventListener("change", updateMenu);
window.addEventListener("hashchange", markSection);
updateMenu();
markSection();
document.querySelector("#year").textContent = new Date().getFullYear();

// The bear only reacts to activity on this page. Nothing is recorded.
const bear = document.querySelector(".bear");
let sleepTimer;
let waveTimer;
function wake() {
  clearTimeout(sleepTimer);
  bear.classList.remove("sleeping");
  sleepTimer = setTimeout(() => bear.classList.add("sleeping"), 45000);
}
function wave() {
  wake();
  bear.classList.add("waving");
  clearTimeout(waveTimer);
  waveTimer = setTimeout(() => bear.classList.remove("waving"), 1350);
}
bear.addEventListener("click", wave);
bear.addEventListener("pointerenter", event => {
  if (event.pointerType === "mouse") wave();
});
for (const event of ["keydown", "pointerdown", "scroll", "pointermove"]) {
  window.addEventListener(event, wake, { passive: true });
}
wake();
