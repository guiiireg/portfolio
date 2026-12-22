// Cinq bandes opaques balayent la fenêtre de droite à gauche.
export function createPageCurtain(mode) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (preference.matches) return { finished: Promise.resolve(), remove() {} };
  const curtain = document.createElement("div");
  curtain.className = `page-curtain page-curtain--${mode}`;
  curtain.setAttribute("aria-hidden", "true");
  for (let index = 0; index < 5; index += 1) {
    const band = document.createElement("span");
    band.className = "page-curtain-band";
    curtain.append(band);
  }
  document.body.append(curtain);
  const animations = [];
  let removed = false;
  const remove = () => {
    if (removed) return;
    removed = true;
    animations.forEach((animation) => animation.cancel());
    curtain.remove();
    preference.removeEventListener("change", remove);
    window.removeEventListener("keydown", onKeydown);
  };
  const onKeydown = (event) => {
    if (event.key === "Escape") remove();
  };
  preference.addEventListener("change", remove, { once: true });
  window.addEventListener("keydown", onKeydown);
  try {
    for (const [index, band] of [...curtain.children].entries()) {
      const from = mode === "cover" ? "translateX(100%)" : "translateX(0)";
      const to = mode === "cover" ? "translateX(0)" : "translateX(-100%)";
      animations.push(
        band.animate([{ transform: from }, { transform: to }], {
          duration: 360,
          delay: index * 40,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "both",
        }),
      );
    }
  } catch {
    remove();
  }
  const finished = Promise.all(
    animations.map((animation) => animation.finished),
  ).catch(() => {});
  if (mode === "reveal") finished.then(remove);
  return { finished, remove };
}
