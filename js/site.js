import { initContentPage } from "./pages/content.js";
import { initPageTransitions } from "./navigation/page-transitions.js";

const menu = document.querySelector(".site-sidebar");
if (menu) {
  const desktop = matchMedia("(min-width: 64rem)");
  const toggle = menu.querySelector("summary");
  const syncMenu = () => {
    menu.open = desktop.matches;
    document.documentElement.classList.add("nav-enhanced");
  };
  syncMenu();
  desktop.addEventListener("change", syncMenu);
  window.addEventListener("pageshow", syncMenu);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open && !desktop.matches) {
      menu.open = false;
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (desktop.matches || !menu.open) return;
    if (!menu.contains(event.target) || event.target.closest("a")) {
      menu.open = false;
    }
  });
  menu.addEventListener("focusout", (event) => {
    if (
      !desktop.matches &&
      event.relatedTarget &&
      !menu.contains(event.relatedTarget)
    ) {
      menu.open = false;
    }
  });
}

initPageTransitions();

if (!document.querySelector(".home-page, .about-page")) initContentPage();
