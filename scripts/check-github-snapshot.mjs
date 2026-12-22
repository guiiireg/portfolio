import assert from "node:assert/strict";
import snapshot from "../assets/data/github.json" with { type: "json" };

assert.equal(snapshot.version, 1);
assert.equal(snapshot.owner, "guiiireg");
assert.ok(Number.isFinite(snapshot.fetchedAt) && snapshot.fetchedAt > 0);
assert.deepEqual(snapshot.repositories.map(({ name }) => name).sort(), [
  "CV",
  "code-quest",
  "exon-bot",
]);
for (const repository of snapshot.repositories) {
  const { name, stars, forks, languages, latestCommit, pushedAt, fetchedAt } =
    repository;
  assert.ok(Number.isInteger(stars) && stars >= 0, `${name}: invalid stars`);
  assert.ok(Number.isInteger(forks) && forks >= 0, `${name}: invalid forks`);
  assert.equal(
    fetchedAt,
    snapshot.fetchedAt,
    `${name}: inconsistent timestamp`,
  );
  assert.ok(
    Number.isFinite(Date.parse(pushedAt)),
    `${name}: invalid push date`,
  );
  assert.ok(
    languages && typeof languages === "object" && !Array.isArray(languages),
  );
  assert.ok(
    Object.values(languages).every(
      (bytes) => Number.isFinite(bytes) && bytes >= 0,
    ),
  );
  assert.match(latestCommit.sha, /^[a-f0-9]{40}$/i, `${name}: invalid commit`);
  assert.ok(
    Number.isFinite(Date.parse(latestCommit.date)),
    `${name}: invalid commit date`,
  );
}
console.log(
  "GitHub snapshot valid: repositories, latest commits, languages and metrics.",
);
