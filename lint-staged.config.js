import { relative } from "node:path";

const groups = [
  [/\.[cm]?js$/i, ["eslint --fix", "prettier --write"]],
  [/\.css$/i, ["stylelint --fix", "prettier --write"]],
  [/\.html$/i, ["prettier --write", "html-validate"]],
  [/\.(?:jsonc?|md|ya?ml|svg)$/i, ["prettier --write"]],
];

export default (files) => {
  const sources = files.filter((file) => {
    const path = relative(process.cwd(), file).replaceAll("\\", "/");
    return (
      !/^(?:dist|node_modules|coverage|\.vercel)\//.test(path) &&
      !path.startsWith(".husky/_/") &&
      !path.startsWith("assets/diagrams/generated/") &&
      path !== "assets/data/github.json" &&
      path !== "package-lock.json"
    );
  });
  return groups.flatMap(([pattern, commands]) => {
    const matching = sources.filter((file) => pattern.test(file));
    if (!matching.length) return [];
    // lint-staged lance les commandes sans shell ; les chemins restent des arguments.
    const argumentsList = matching
      .map((file) => JSON.stringify(file))
      .join(" ");
    return commands.map((command) => `${command} ${argumentsList}`);
  });
};
