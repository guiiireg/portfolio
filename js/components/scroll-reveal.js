// Animation progressive partagée, sans masquer le contenu en CSS.
export function initScrollReveal(selector) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (
    preference.matches ||
    !("IntersectionObserver" in window) ||
    !Element.prototype.animate
  )
    return;
  const root = document.documentElement;
  const active = new Set();
  let scrollObserver;
  let started = false;
  const waiting = new MutationObserver(start);
  const onPreference = () => {
    if (preference.matches) stop();
  };
  function stop() {
    waiting.disconnect();
    scrollObserver?.disconnect();
    active.forEach((animation) => animation.cancel());
    preference.removeEventListener("change", onPreference);
  }
  function start() {
    if (
      started ||
      root.matches(".intro-pending, .intro-active") ||
      document.querySelector(".page-curtain")
    )
      return;
    started = true;
    waiting.disconnect();
    scrollObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          scrollObserver.unobserve(entry.target);
          if (preference.matches) continue;
          const delay = Number(entry.target.dataset.revealOrder || 0) * 55;
          const animation = entry.target.animate(
            [
              { opacity: 0, transform: "translateY(12px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 420,
              delay,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            },
          );
          active.add(animation);
          animation.finished
            .catch(() => {})
            .finally(() => active.delete(animation));
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );
    const targets = document.querySelectorAll(selector);
    targets.forEach((target, index) => {
      const box = target.getBoundingClientRect();
      if (box.top < innerHeight && box.bottom > 0) return;
      target.dataset.revealOrder = String(index % 3);
      scrollObserver.observe(target);
    });
  }
  waiting.observe(root, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    subtree: true,
  });
  preference.addEventListener("change", onPreference);
  window.addEventListener("pagehide", stop, { once: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
}
