(() => {
  const key = "portfolio:name-intro:v1";
  const root = document.documentElement;
  const navigation = performance.getEntriesByType("navigation")[0];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || location.hash || navigation?.type === "back_forward")
    return;
  if (!Element.prototype.animate) return;
  try {
    if (navigation?.type !== "reload" && sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "seen");
  } catch {
    // Sans stockage, conserver un accès immédiat à la page.
    return;
  }

  const animationURL = new URL(
    "animations/name-intro.js",
    document.currentScript.src,
  );
  let cancelled = false;
  let finish;
  const restore = () => {
    root.classList.remove("intro-pending", "intro-active");

    clearTimeout(timeout);
    window.removeEventListener("pagehide", cancel);
    window.removeEventListener("keydown", cancel, true);
  };
  const cancel = () => {
    cancelled = true;
    finish();
  };
  finish = restore;
  // Un import lent ou en échec ne doit jamais masquer durablement le contenu.
  const timeout = setTimeout(cancel, 3000);
  window.addEventListener("pagehide", cancel, { once: true });
  window.addEventListener("keydown", cancel, { capture: true, once: true });
  root.classList.add("intro-pending");

  document.addEventListener(
    "DOMContentLoaded",
    async () => {
      try {
        const { playNameIntro } = await import(animationURL.href);
        if (cancelled) return;
        const title = document.querySelector(".hero-title");
        if (!title) return restore();
        finish = playNameIntro(title, restore);
      } catch {
        restore();
      }
    },
    { once: true },
  );
})();
