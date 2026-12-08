const menuKnap = document.querySelector(".menuknap");
const menu = document.querySelector("#hovedmenu");
const mobil = window.matchMedia("(max-width: 640px)");

function visMenu(aaben) {
  menu.hidden = !aaben;
  menuKnap.setAttribute("aria-expanded", String(aaben));
}

function tilpasMenu() {
  menuKnap.hidden = !mobil.matches;
  visMenu(!mobil.matches);
}

menuKnap.addEventListener("click", () => visMenu(menu.hidden));
mobil.addEventListener("change", tilpasMenu);

menu.addEventListener("click", (event) => {
  if (mobil.matches && event.target.closest("a")) {
    visMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobil.matches && !menu.hidden) {
    visMenu(false);
    menuKnap.focus();
  }
});

tilpasMenu();
