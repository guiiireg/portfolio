import { initScrollReveal } from "../components/scroll-reveal.js";

export function initHomeMotion() {
  initScrollReveal(
    ".home-page .project-card, .home-page .contact-banner, .home-page .github-profile",
  );
}
