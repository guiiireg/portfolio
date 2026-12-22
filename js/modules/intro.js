function isPageReload() {
  

  
}

export function initIntro(prefersReducedMotion, arrivedViaTransition) {
  document
    .querySelectorAll(
      'a[href="./index.html"], a[href="../index.html"], a[href="index.html"], a[href="./"]',
    )
    .forEach((link) => {
      link.addEventListener("click", () => {
        sessionStorage.setItem("skip-intro-from-nav", "true");
      });
    });

  const introOverlay = document.querySelector(".intro-overlay");
  if (!introOverlay) return;

  const skipIntroFromNav =
    sessionStorage.getItem("skip-intro-from-nav") === "true";

  let timers = [];
  const clearAllTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  };

  const handleIntroKeydown = (event) => {
    if (
      event.key === "Escape" &&
      document.body.classList.contains("intro-active")
    ) {
      completeIntro();
    }
  };

  const completeIntro = () => {
    clearAllTimers();
    window.removeEventListener("keydown", handleIntroKeydown);
    introOverlay.classList.add("intro-hidden");
    document.body.classList.remove("intro-active");
    document.body.classList.add("intro-completed");
  };

  if (prefersReducedMotion) {
    completeIntro();
    return;
  }

  if (isPageReload()) {
    sessionStorage.removeItem("skip-intro-from-nav");
  } else if (skipIntroFromNav || arrivedViaTransition) {
    sessionStorage.removeItem("skip-intro-from-nav");
    completeIntro();
    return;
  }

  document.body.classList.add("intro-active");

  introOverlay.addEventListener("click", completeIntro, { once: true });
  window.addEventListener("keydown", handleIntroKeydown);

  const introBrand = document.getElementById("intro-brand");
  const heroBrand = document.querySelector(".hero-grounding-brand");

  

  

  

  
}
