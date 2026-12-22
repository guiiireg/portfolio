import { initDiagramPan } from "./diagram-pan.js";
import { createDiagramZoom } from "./diagram-zoom.js";

function createViewer() {
  const dialog = document.createElement("dialog");
  dialog.className = "diagram-viewer";
  dialog.setAttribute("aria-labelledby", "diagram-viewer-title");
  dialog.setAttribute("aria-describedby", "diagram-viewer-help");
  dialog.innerHTML = `
    <header class="diagram-viewer-header">
      <h2 id="diagram-viewer-title">Architecture en détail</h2>
      <button type="button" data-close>Fermer</button>
    </header>
    <p id="diagram-viewer-help">
      Zoom : boutons ou touches + et -. Déplacement : glisser,
      faire défiler ou utiliser les flèches du clavier.
    </p>
    <div class="diagram-viewer-tools" role="group" aria-label="Zoom du diagramme">
      <button type="button" data-zoom="out" aria-label="Réduire le diagramme">−</button>
      <output aria-live="polite" aria-atomic="true">100 %</output>
      <button type="button" data-zoom="in" aria-label="Agrandir le diagramme">+</button>
      <button type="button" data-zoom="reset">100 %</button>
      <button type="button" data-zoom="fit">Vue d'ensemble</button>
    </div>
    <div class="diagram-viewer-viewport" tabindex="0" role="region"
      aria-label="Diagramme : déplacement avec les flèches du clavier">
      <img class="diagram-viewer-image" alt="" draggable="false">
    </div>`;
  document.body.append(dialog);
  const viewport = dialog.querySelector(".diagram-viewer-viewport");
  const image = dialog.querySelector("img");
  const reset = createDiagramZoom(dialog, viewport, image);
  initDiagramPan(viewport);
  let opener;
  dialog.querySelector("[data-close]").addEventListener("click", () => {
    dialog.close();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("diagram-viewer-open");
    opener?.focus({ preventScroll: true });
    image.removeAttribute("src");
  });
  window.addEventListener("pagehide", () => {
    document.documentElement.classList.remove("diagram-viewer-open");
    if (dialog.open) dialog.close();
  });
  return (link) => {
    const source = link.querySelector("img");
    opener = link;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    const width = Number(source.getAttribute("width"));
    const height = Number(source.getAttribute("height"));
    image.width = width;
    image.height = height;
    dialog.showModal();
    document.documentElement.classList.add("diagram-viewer-open");
    reset(width, height);
    viewport.focus({ preventScroll: true });
  };
}

export function initDiagramViewers() {
  if (typeof HTMLDialogElement === "undefined") return;
  if (!HTMLDialogElement.prototype.showModal) return;
  let open;
  document.querySelectorAll(".architecture-diagram > a").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute(
      "aria-label",
      "Ouvrir le diagramme avec les commandes de zoom",
    );
    link.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      open ??= createViewer();
      open(link);
    });
  });
}
