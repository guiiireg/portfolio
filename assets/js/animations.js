document.addEventListener("DOMContentLoaded", () => {
  const heroTitle = document.querySelector("#hero h1");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!heroTitle || prefersReducedMotion) {
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-done");
    return;
  }

  const rect = heroTitle.getBoundingClientRect();
  const deltaX = window.innerWidth / 2 - (rect.left + rect.width / 2);
  const deltaY = window.innerHeight / 2 - (rect.top + rect.height / 2);

  heroTitle.style.transform = `translate(${deltaX}px, ${deltaY + 20}px) scale(1.15)`;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroTitle.style.transition =
        "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      heroTitle.style.opacity = "1";
      heroTitle.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.15)`;
    });
  });

  setTimeout(() => {
    heroTitle.style.transition =
      "transform 0.85s cubic-bezier(0.76, 0, 0.24, 1)";
    heroTitle.style.transform = "translate(0, 0) scale(1)";
  }, 1050);

  setTimeout(() => {
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-done");
    heroTitle.style.transition = "";
    heroTitle.style.transform = "";
    heroTitle.style.opacity = "";
  }, 1850);
});

document.addEventListener("click", (event) => {
  document.querySelectorAll(".tech-bubble[open]").forEach((bubble) => {
    if (!bubble.contains(event.target)) {
      bubble.removeAttribute("open");
    }
  });
});
