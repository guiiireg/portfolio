// La copie est déclenchée uniquement par une action explicite.
export function initCopyButtons() {
  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    const status = document.getElementById(button.dataset.copyStatus);
    if (!status) return;
    button.addEventListener("click", async () => {
      status.textContent = "";
      try {
        if (!navigator.clipboard?.writeText)
          throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(button.dataset.copyEmail);
        status.textContent = "Adresse copiée.";
      } catch {
        status.textContent = `Copie indisponible. L'adresse est ${button.dataset.copyEmail}.`;
      }
    });
  });
}
