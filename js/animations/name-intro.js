// Déplace une copie décorative du nom vers le véritable titre de l'accueil.
export function playNameIntro(title, onFinish) {
  const root = document.documentElement;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const screen = document.createElement("div");
  screen.className = "name-intro";
  screen.setAttribute("aria-hidden", "true");
  const name = title.cloneNode(true);
  name.removeAttribute("id");
  name.className = "hero-title name-intro-title";
  screen.append(name);
  document.body.append(screen);

  const destination = title.getBoundingClientRect();
  name.style.left = `${destination.left}px`;
  name.style.top = `${destination.top}px`;
  name.style.width = `${destination.width}px`;
  const range = document.createRange();
  range.selectNodeContents(title);
  const text = range.getBoundingClientRect();
  const x = (innerWidth - text.width) / 2 - text.left;
  const y = (innerHeight - text.height) / 2 - text.top;
  const position = `translate(${x}px, ${y}px)`;
  name.style.transform = position;
  root.classList.replace("intro-pending", "intro-active");

  let finished = false;
  const animations = [];
  const events = ["keydown", "pointerdown", "wheel", "touchstart"];
  const finish = () => {
    if (finished) return;
    finished = true;
    animations.forEach((animation) => animation.cancel());
    screen.remove();
    root.classList.remove("intro-pending", "intro-active");
    events.forEach((event) => window.removeEventListener(event, finish, true));
    window.removeEventListener("resize", finish);
    window.removeEventListener("pagehide", finish);
    preference.removeEventListener("change", finish);
    onFinish();
  };
  events.forEach((event) =>
    window.addEventListener(event, finish, {
      capture: true,
      passive: true,
      once: true,
    }),
  );
  window.addEventListener("resize", finish, { once: true });
  window.addEventListener("pagehide", finish, { once: true });
  preference.addEventListener("change", finish, { once: true });

  try {
    if (preference.matches || scrollY > 0) {
      finish();
      return finish;
    }
    animations.push(
      name.animate(
        [{ transform: position }, { transform: "translate(0, 0)" }],
        {
          delay: 400,
          duration: 850,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "both",
        },
      ),
    );
    animations.push(
      screen.animate(
        [
          { backgroundColor: getComputedStyle(screen).backgroundColor },
          { backgroundColor: "transparent" },
        ],
        {
          delay: 650,
          duration: 600,
          fill: "forwards",
        },
      ),
    );
    Promise.all(animations.map((animation) => animation.finished)).then(
      finish,
      finish,
    );
  } catch {
    finish();
  }
  return finish;
}
