const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

function reveal(element, delay = 0) {
  if (!motion.matches || element.matches(":focus-within")) return;

  element.animate(
    [
      { opacity: 0, transform: "translateY(12px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    {
      duration: 540,
      delay,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "backwards",
    },
  );
}

if (motion.matches && Element.prototype.animate) {
  document.querySelectorAll("#hero > *").forEach((element, index) => {
    reveal(element, index * 65);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        reveal(entry.target);
      }
    });

    document.querySelectorAll("main > section > h2, main article, #skills section")
      .forEach((element) => {
        if (element.getBoundingClientRect().top >= window.innerHeight) {
          observer.observe(element);
        }
      });
  }
}
