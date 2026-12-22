// Un sommaire réactif qui conserve les liens d'ancrage natifs.
export function initSectionNavigation(selector) {
  const links = [...document.querySelectorAll(`${selector} a[href^="#"]`)];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const sections = new Map();
  links.forEach((link) => {
    const id = link.hash.slice(1);
    const section = document.getElementById(id)?.closest("section");
    if (section) sections.set(section, id);
  });
  const activate = (id) => {
    if (!links.some((link) => link.hash === `#${id}`)) return;
    links.forEach((link) => {
      if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  let observer;
  let endObserver;
  let frame;
  const track = () => {
    observer?.disconnect();
    endObserver?.disconnect();
    const bottom = Math.max(0, innerHeight - 160);
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activate(sections.get(entry.target));
        });
      },
      { rootMargin: `-96px 0px -${bottom}px 0px`, threshold: 0 },
    );
    sections.forEach((id, section) => observer.observe(section));
    const footer = document.querySelector(".site-footer");
    if (footer) {
      endObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) activate([...sections.values()].at(-1));
        },
        { threshold: 0.1 },
      );
      endObserver.observe(footer);
    }
  };
  activate(location.hash.slice(1) || links[0].hash.slice(1));
  track();
  window.addEventListener("hashchange", () => activate(location.hash.slice(1)));
  window.addEventListener("resize", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(track);
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) track();
  });
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    endObserver?.disconnect();
  });
}
