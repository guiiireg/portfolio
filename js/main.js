import { initCurtain } from './modules/curtain.js';
import { initIntro } from './modules/intro.js';
import { initNavDrawer } from './modules/nav-drawer.js';
import { initSkillsCarousel } from './modules/skills-carousel.js';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  const arrivedViaTransition = initCurtain(prefersReducedMotion);
  initNavDrawer();
  initIntro(prefersReducedMotion, arrivedViaTransition);
  initSkillsCarousel(prefersReducedMotion);
});
