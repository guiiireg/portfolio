export function initCurtain(prefersReducedMotion) {
  const curtain = document.getElementById('page-curtain');
  const arrivedViaTransition =
    sessionStorage.getItem('page-transitioning') === 'true';

  if (arrivedViaTransition && curtain && !prefersReducedMotion) {
    sessionStorage.removeItem('page-transitioning');
    document.body.classList.add('curtain-active');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove('curtain-active');
        document.body.classList.add('curtain-exit');

        setTimeout(() => {
          document.body.classList.remove('curtain-exit');
          curtain.classList.remove('curtain-in');
        }, 500);
      });
    });
  }

  if (!prefersReducedMotion && curtain) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href) return;

      const isExternal =
        link.hostname !== window.location.hostname ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#') ||
        (link.hasAttribute('rel') &&
          link.getAttribute('rel').includes('external'));

      if (isExternal) return;

      const targetUrl = new URL(href, window.location.href);
      if (
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search
      ) {
        return;
      }

      event.preventDefault();
      sessionStorage.setItem('page-transitioning', 'true');
      curtain.classList.add('curtain-in');

      setTimeout(() => {
        window.location.href = href;
      }, 440);
    });
  }

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    sessionStorage.removeItem('page-transitioning');
    if (curtain) {
      curtain.classList.remove('curtain-in');
    }
    document.body.classList.remove('curtain-active', 'curtain-exit');
  });

  return arrivedViaTransition;
}
