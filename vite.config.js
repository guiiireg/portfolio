import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { interfacePlugin } from "./scripts/interface-plugin.mjs";
import {
  diagramAssetFileName,
  diagramAssetsPlugin,
} from "./scripts/diagram-assets.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  publicDir: false,
  plugins: [interfacePlugin(), diagramAssetsPlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },

  preview: {
    port: 4173,
    strictPort: true,
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,

    rollupOptions: {
      output: { assetFileNames: diagramAssetFileName },
      input: {
        home: resolve(root, "index.html"),
        about: resolve(root, "pages/about.html"),
        projects: resolve(root, "pages/projects.html"),
        experience: resolve(root, "pages/experience.html"),
        skills: resolve(root, "pages/skills.html"),
        contact: resolve(root, "pages/contact.html"),
        codeQuest: resolve(root, "pages/projects/code-quest.html"),
        exonBot: resolve(root, "pages/projects/exon-bot.html"),
        cvGenerator: resolve(root, "pages/projects/cv-generator.html"),
      },
    },
  },
});
