const owner = "guiiireg";

async function request(path) {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${path}`,
    {
      headers,
      signal: AbortSignal.timeout(15000),
    },
  );
  if (!response.ok) throw new Error(`GitHub ${path}: HTTP ${response.status}`);
  return response.json();
}

export async function collectRepository(name) {
  const [repository, languages, commits] = await Promise.all([
    request(name),
    request(`${name}/languages`),
    request(`${name}/commits?per_page=1`),
  ]);
  const commit = commits[0];
  const committedAt = commit?.commit?.committer?.date;
  if (
    repository.private !== false ||
    !Number.isInteger(repository.stargazers_count) ||
    !Number.isInteger(repository.forks_count) ||
    !Number.isFinite(Date.parse(repository.pushed_at)) ||
    !languages ||
    typeof languages !== "object" ||
    Array.isArray(languages) ||
    !Object.values(languages).every(
      (bytes) => Number.isFinite(bytes) && bytes >= 0,
    ) ||
    !/^[a-f0-9]{40}$/i.test(commit?.sha ?? "") ||
    !Number.isFinite(Date.parse(committedAt))
  )
    throw new Error(`Invalid public GitHub data for ${name}`);
  return {
    name,
    stars: repository.stargazers_count,
    forks: repository.forks_count,
    pushedAt: repository.pushed_at,
    languages,
    latestCommit: { sha: commit.sha, date: committedAt },
  };
}
