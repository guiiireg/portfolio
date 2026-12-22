import { initDiagramViewers } from "../components/diagram-viewer.js";
import { initCopyButtons } from "../components/copy-buttons.js";
import { initInfoBubbles } from "../components/info-bubbles.js";
import { initScrollReveal } from "../components/scroll-reveal.js";
import { initSectionNavigation } from "../components/section-navigation.js";

export function initContentPage() {
  initInfoBubbles(".skill-detail, .experience-detail");
  initSectionNavigation(".section-nav");
  initScrollReveal("[data-reveal]");
  initCopyButtons();
  initDiagramViewers();
}
