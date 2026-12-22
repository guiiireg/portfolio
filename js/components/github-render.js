const number = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });
const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });

export function renderGitHubRepository(card, repository) {
  card.querySelector("[data-github-stats]").textContent =
    `${number.format(repository.stars)} étoiles · ${number.format(repository.forks)} forks`;
  const activity = card.querySelector("[data-github-push]");
  const time = document.createElement("time");
  time.dateTime = repository.pushedAt;
  time.textContent = date.format(new Date(repository.pushedAt));
  activity.replaceChildren("Dernier push : ", time);
  if (repository.latestCommit) {
    const link = document.createElement("a");
    const { sha, date: committedAt } = repository.latestCommit;
    link.href = `https://github.com/guiiireg/${repository.name}/commit/${sha}`;
    link.textContent = `Commit ${sha.slice(0, 7)}`;
    link.title = `Dernier commit du ${date.format(new Date(committedAt))}`;
    activity.append(" · ", link);
  }
}

export function renderGitHubLanguages(section, repositories) {
  const totals = new Map();
  for (const repository of repositories) {
    for (const [language, bytes] of Object.entries(repository.languages)) {
      totals.set(language, (totals.get(language) ?? 0) + bytes);
    }
  }
  const entries = [...totals].filter(([, bytes]) => bytes > 0);
  entries.sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  const note = section.querySelector("[data-github-language-note]");
  if (!total) {
    note.textContent = "Aucune donnée de langage disponible pour ces dépôts.";
    return;
  }
  const shown = entries.slice(0, 5);
  const rest = entries.slice(5).reduce((sum, [, bytes]) => sum + bytes, 0);
  if (rest) shown.push(["Autres", rest]);
  const list = section.querySelector("[data-github-languages]");
  const rows = shown.map(([language, bytes]) => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = language;
    const share = `${number.format((bytes / total) * 100)} %`;
    const meter = document.createElement("meter");
    meter.min = 0;
    meter.max = total;
    meter.value = bytes;
    meter.setAttribute("aria-label", `${language} : ${share} du code mesuré`);
    const percentage = document.createElement("span");
    percentage.textContent = share;
    item.append(label, meter, percentage);
    return item;
  });
  list.replaceChildren(...rows);
  note.textContent =
    "Répartition du code des trois dépôts, mesurée en octets par GitHub.";
}
