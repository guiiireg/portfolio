import { readFile, readdir } from "node:fs/promises";

// Les liens de téléchargement gardent le même chemin dans les sources et le build.
export function diagramAssetsPlugin() {
  return {
    name: "portfolio-diagram-assets",
    async generateBundle() {
      const directory = new URL("../assets/diagrams/", import.meta.url);
      for (const name of (await readdir(directory)).sort()) {
        if (!name.endsWith(".mmd")) continue;
        this.emitFile({
          type: "asset",
          fileName: `assets/diagrams/${name}`,
          source: await readFile(new URL(name, directory), "utf8"),
        });
      }
    },
  };
}

export function diagramAssetFileName(asset) {
  const diagram = asset.originalFileNames.some((name) =>
    name.includes("assets/diagrams/generated/"),
  );
  return diagram
    ? "assets/diagrams/generated/[name][extname]"
    : "assets/[name]-[hash][extname]";
}
