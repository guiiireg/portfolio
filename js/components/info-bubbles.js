// Les détails restent utilisables au clavier et sans JavaScript.
export function initInfoBubbles(selector = ".info-bubble") {
  const bubbles = [...document.querySelectorAll(selector)];
  if (!bubbles.length) return;
  for (const bubble of bubbles) {
    bubble.addEventListener("toggle", () => {
      if (bubble.open)
        bubbles.forEach((other) => {
          if (other !== bubble) other.open = false;
        });
    });
    bubble.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !bubble.contains(event.relatedTarget)) {
        bubble.open = false;
      }
    });
  }
  document.addEventListener("click", (event) => {
    bubbles.forEach((bubble) => {
      if (bubble.open && !bubble.contains(event.target)) bubble.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const bubble = bubbles.find((item) => item.open);
    if (!bubble) return;
    event.preventDefault();
    bubble.open = false;
    bubble.querySelector("summary").focus();
  });
  window.addEventListener("pagehide", () => {
    bubbles.forEach((bubble) => {
      bubble.open = false;
    });
  });
}
