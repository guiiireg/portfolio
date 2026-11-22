function isPageReload() {
  try {
    const navEntries = performance.getEntriesByType('navigation');
    if (navEntries && navEntries.length > 0) {
      return navEntries[0].type === 'reload';
    }
    if (window.performance && window.performance.navigation) {
      return window.performance.navigation.type === 1;
    }
  } catch (_) {
    return false;
  }
  return false;
}

export function initIntro(prefersReducedMotion, arrivedViaTransition) {
  document
    .querySelectorAll(
      'a[href="./index.html"], a[href="../index.html"], a[href="index.html"], a[href="./"]',
    )
    .forEach((link) => {
      link.addEventListener('click', () => {
        sessionStorage.setItem('skip-intro-from-nav', 'true');
      });
    });

  const introOverlay = document.querySelector('.intro-overlay');
  if (!introOverlay) return;

  const skipIntroFromNav =
    sessionStorage.getItem('skip-intro-from-nav') === 'true';

  let timers = [];
  const clearAllTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  };

  const handleIntroKeydown = (event) => {
    if (
      event.key === 'Escape' &&
      document.body.classList.contains('intro-active')
    ) {
      completeIntro();
    }
  };

  const completeIntro = () => {
    clearAllTimers();
    window.removeEventListener('keydown', handleIntroKeydown);
    introOverlay.classList.add('intro-hidden');
    document.body.classList.remove('intro-active');
    document.body.classList.add('intro-completed');
  };

  if (prefersReducedMotion) {
    completeIntro();
    return;
  }

  if (isPageReload()) {
    sessionStorage.removeItem('skip-intro-from-nav');
  } else if (skipIntroFromNav || arrivedViaTransition) {
    sessionStorage.removeItem('skip-intro-from-nav');
    completeIntro();
    return;
  }

  document.body.classList.add('intro-active');

  introOverlay.addEventListener('click', completeIntro, { once: true });
  window.addEventListener('keydown', handleIntroKeydown);

  const introBrand = document.getElementById('intro-brand');
  const heroBrand = document.querySelector('.hero-grounding-brand');

  const computeAnchorTransform = () => {
    if (!introBrand || !heroBrand) return;

    const currentTransform = introBrand.style.transform;
    introBrand.style.transform = 'none';

    const fromRect = introBrand.getBoundingClientRect();
    const toRect = heroBrand.getBoundingClientRect();

    introBrand.style.transform = currentTransform;

    if (fromRect.width === 0 || toRect.width === 0) return;

    const scale = toRect.width / fromRect.width;
    const dx =
      toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const dy =
      toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);

    introOverlay.style.setProperty('--anchor-x', `${dx}px`);
    introOverlay.style.setProperty('--anchor-y', `${dy}px`);
    introOverlay.style.setProperty('--anchor-scale', scale.toFixed(4));
  };

  timers.push(
    setTimeout(() => {
      introOverlay.classList.add('phase-reveal');
    }, 80),
  );

  timers.push(
    setTimeout(() => {
      computeAnchorTransform();
      introOverlay.classList.add('phase-anchor');
    }, 1150),
  );

  timers.push(
    setTimeout(() => {
      completeIntro();
    }, 2050),
  );
}
