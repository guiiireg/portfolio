import { loadGitHubRepository } from "./github-api.js";
import {
  renderGitHubLanguages,
  renderGitHubRepository,
} from "./github-render.js";

export function initGitHubActivity() {
  const section = document.querySelector("[data-github-profile]");
  if (!section) return;
  const status = section.querySelector("[data-github-status]");
  async function load() {
    section.setAttribute("aria-busy", "true");
    status.textContent = "Chargement des données publiques GitHub…";
    const cards = [...section.querySelectorAll("[data-github-repo]")];
    const results = await Promise.all(
      cards.map(async (card) => {
        try {
          const repository = await loadGitHubRepository(
            card.dataset.githubRepo,
          );
          renderGitHubRepository(card, repository);
          return repository;
        } catch {
          card.querySelector("[data-github-stats]").textContent =
            "Statistiques indisponibles. Le dépôt reste accessible sur GitHub.";
          return null;
        }
      }),
    );
    const loaded = results.filter(Boolean);
    if (loaded.length === cards.length) {
      renderGitHubLanguages(section, loaded);
      const refreshed = new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "short",
        timeStyle: "short",
      }).format(new Date(Math.min(...loaded.map((repo) => repo.fetchedAt))));
      status.textContent = `Données GitHub mises à jour le ${refreshed}.`;
    } else {
      section.querySelector("[data-github-language-note]").textContent =
        "Synthèse des langages indisponible pour le moment.";
      status.textContent = loaded.length
        ? "Certaines statistiques sont indisponibles. Les liens GitHub restent accessibles."
        : "GitHub est indisponible ou sa limite de requêtes est atteinte. Consultez le profil directement.";
    }
    section.setAttribute("aria-busy", "false");
  }
  if (!("IntersectionObserver" in window)) {
    load();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    },
    { rootMargin: "200px" },
  );
  observer.observe(section);
}
