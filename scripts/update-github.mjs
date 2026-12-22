import { mkdir, rename, writeFile } from "node:fs/promises";
import { collectRepository } from "./github-snapshot.mjs";

const repositories = await Promise.all(
  ["code-quest", "exon-bot", "CV"].map(collectRepository),
);
const fetchedAt = Date.now();
const snapshot = {
  version: 1,
  owner: "guiiireg",
  fetchedAt,
  repositories: repositories.map((repository) => ({
    ...repository,
    fetchedAt,
  })),
};
const directory = new URL("../assets/data/", import.meta.url);
const target = new URL("github.json", directory);
const temporary = new URL("github.json.tmp", directory);
await mkdir(directory, { recursive: true });
// Tous les appels doivent réussir avant de remplacer le dernier instantané valide.
await writeFile(temporary, `${JSON.stringify(snapshot)}\n`);
await rename(temporary, target);
console.log(
  `GitHub activity refreshed for ${repositories.length} public repositories.`,
);
