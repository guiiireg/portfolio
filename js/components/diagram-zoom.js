export function createDiagramZoom(dialog, viewport, image) {
  const status = dialog.querySelector("output");
  const minus = dialog.querySelector('[data-zoom="out"]');
  const plus = dialog.querySelector('[data-zoom="in"]');
  let scale = 1;
  let width = 1;
  let height = 1;
  const resize = (next) => {
    const previous = scale;
    const x = (viewport.scrollLeft + viewport.clientWidth / 2) / previous;
    const y = (viewport.scrollTop + viewport.clientHeight / 2) / previous;
    scale = Math.max(0.1, Math.min(3, next));
    image.style.inlineSize = `${width * scale}px`;
    status.textContent = `${Math.round(scale * 100)} %`;
    minus.disabled = scale <= 0.1;
    plus.disabled = scale >= 3;
    viewport.scrollLeft = x * scale - viewport.clientWidth / 2;
    viewport.scrollTop = y * scale - viewport.clientHeight / 2;
  };
  const action = (name) => {
    if (name === "in") resize(scale + 0.25);
    if (name === "out") resize(scale - 0.25);
    if (name === "reset") resize(1);
    if (name === "fit") {
      resize(
        Math.min(
          (viewport.clientWidth - 24) / width,
          (viewport.clientHeight - 24) / height,
          1,
        ),
      );
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
    }
  };
  dialog.querySelectorAll("[data-zoom]").forEach((button) => {
    button.addEventListener("click", () => action(button.dataset.zoom));
  });
  viewport.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const shortcut = { "+": "in", "=": "in", "-": "out", 0: "reset" }[
      event.key
    ];
    if (!shortcut) return;
    event.preventDefault();
    action(shortcut);
  });
  return (originalWidth, originalHeight) => {
    width = originalWidth;
    height = originalHeight;
    resize(1);
    viewport.scrollLeft = 0;
    viewport.scrollTop = 0;
  };
}
