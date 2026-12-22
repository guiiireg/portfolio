import { createPageCurtain } from "../animations/page-curtain.js";

// Couvrir la page avant la navigation, puis révéler le document suivant.
export function initPageTransitions() {
  const main = document.querySelector("main");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (!main?.animate) return;
  const key = "portfolio:page-curtain:v2";
  let leaving = false;
  let curtain;
  const reveal = () => {
    if (!document.documentElement.classList.contains("intro-pending")) {
      curtain = createPageCurtain("reveal");
    }
  };
  try {
    const arrival = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    const historyVisit =
      performance.getEntriesByType("navigation")[0]?.type === "back_forward";
    if (
      (historyVisit ||
        (arrival?.url === location.href &&
          Date.now() - arrival.time < 10000)) &&
      !preference.matches
    ) {
      reveal();
    }
  } catch {
    // La navigation reste possible quand le stockage est indisponible.
  }
  window.addEventListener("pageshow", (event) => {
    leaving = false;
    if (event.persisted) {
      curtain?.remove();
      reveal();
    }
  });
  window.addEventListener("pagehide", () => curtain?.remove());
  document.addEventListener("click", async (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest("a[href]");
    if (
      !link ||
      link.hasAttribute("download") ||
      (link.target && link.target !== "_self")
    )
      return;
    const url = new URL(link.href, location.href);
    if (
      url.origin !== location.origin ||
      url.hash ||
      url.href === location.href
    )
      return;
    if (!url.pathname.endsWith(".html") && !url.pathname.endsWith("/")) return;
    if (preference.matches) return;
    event.preventDefault();
    if (leaving) return;
    leaving = true;
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({ url: url.href, time: Date.now() }),
      );
    } catch {
      // Le balayage de sortie reste disponible sans stockage.
    }
    try {
      curtain?.remove();
      curtain = createPageCurtain("cover");
      await Promise.race([
        curtain.finished.then(
          () => new Promise((resolve) => setTimeout(resolve, 80)),
        ),
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    } finally {
      location.assign(url.href);
    }
  });
}
