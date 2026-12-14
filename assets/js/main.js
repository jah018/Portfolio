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

if (typeof IntersectionObserver === "function" &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const elementer = document.querySelectorAll(
    ".egenskaber--forside .ramme, .vaerktoejer, .projektoversigt h2, .projektoversigt .projektkort"
  );

  const observatoer = new IntersectionObserver((poster) => {
    for (const post of poster) {
      if (post.isIntersecting) {
        observatoer.unobserve(post.target);
        post.target.classList.replace("afventer-rul", "rul-ind");
      }
    }
  });

  for (const element of elementer) {
    element.classList.add("afventer-rul");
    observatoer.observe(element);
    element.addEventListener("focusin", () => {
      observatoer.unobserve(element);
      element.classList.remove("afventer-rul", "rul-ind");
    }, { once: true });
  }
}
