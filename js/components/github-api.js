import snapshot from "../../assets/data/github.json" with { type: "json" };

const owner = "guiiireg";
const repositories = new Set(["code-quest", "exon-bot", "CV"]);
const lifetime = 15 * 60 * 1000;

async function request(path) {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${path}`,
    {
      headers: { Accept: "application/vnd.github+json" },
      credentials: "omit",
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!response.ok) throw new Error(`GitHub : ${response.status}`);
  return response.json();
}

export async function loadGitHubRepository(name) {
  if (!repositories.has(name)) throw new Error("Dépôt non configuré");
  const saved =
    snapshot.version === 1 && snapshot.owner === owner
      ? snapshot.repositories.find((repository) => repository.name === name)
      : undefined;
  const savedAge = Date.now() - saved?.fetchedAt;
  if (saved && savedAge >= 0 && savedAge < 36 * 60 * 60 * 1000) return saved;
  const key = `portfolio:github:${owner}/${name}:v1`;
  try {
    const cached = JSON.parse(sessionStorage.getItem(key));
    const age = Date.now() - cached?.fetchedAt;
    if (cached?.name === name && age >= 0 && age < lifetime) return cached;
  } catch {
    // Le chargement direct fonctionne aussi sans stockage.
  }
  const responses = await Promise.all([
    request(name),
    request(`${name}/languages`),
  ]).catch((error) => {
    if (saved) return null;
    throw error;
  });
  if (!responses) return saved;
  const [repository, languages] = responses;
  if (
    repository.private !== false ||
    !Number.isInteger(repository.stargazers_count) ||
    !Number.isInteger(repository.forks_count) ||
    !Number.isFinite(Date.parse(repository.pushed_at)) ||
    !languages ||
    Array.isArray(languages) ||
    !Object.values(languages).every(
      (bytes) => Number.isFinite(bytes) && bytes >= 0,
    )
  )
    throw new Error("Réponse GitHub inattendue");
  const result = {
    name,
    stars: repository.stargazers_count,
    forks: repository.forks_count,
    pushedAt: repository.pushed_at,
    languages,
    fetchedAt: Date.now(),
  };
  try {
    sessionStorage.setItem(key, JSON.stringify(result));
  } catch {
    // Une limite de stockage ne masque pas les données reçues.
  }
  return result;
}
