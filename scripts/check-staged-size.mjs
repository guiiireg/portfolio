import { spawnSync } from "node:child_process";

const result = spawnSync("git", ["diff", "--cached", "--numstat", "-z"], {
  encoding: "utf8",
});
if (result.error || result.status !== 0) {
  console.error("Unable to read staged changes.");
  process.exit(1);
}
let changed = 0;
const records = result.stdout.split("\0");
for (let index = 0; index < records.length; index += 1) {
  const match = /^(\d+|-)\t(\d+|-)\t/.exec(records[index]);
  if (!match) continue;
  if (match[1] !== "-") changed += Number(match[1]) + Number(match[2]);
  // Un renommage utilise deux chemins supplémentaires dans le format NUL.
  if (records[index].slice(match[0].length) === "") index += 2;
}
if (changed >= 100) {
  console.error(
    `Commit too large: ${changed} changed lines. Stage fewer than 100.`,
  );
  process.exit(1);
}
