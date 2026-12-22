import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";
import sharp from "sharp";

const projects = ["code-quest", "exon-bot", "cv-generator"];
const repository = new URL("../", import.meta.url);

for (const root of [repository, new URL("dist/", repository)]) {
  const checked = new Set();
  let images = 0;
  async function visit(node, page) {
    const attrs = Object.fromEntries(
      (node.attrs ?? []).map(({ name, value }) => [name, value]),
    );
    const path = node.tagName === "img" ? attrs.src : attrs.href;
    if (path?.includes("/diagrams/") && /\.(svg|mmd)$/.test(path)) {
      const target = path.startsWith("/")
        ? new URL(`.${path}`, root)
        : new URL(path, page);
      await access(target);
      if (node.tagName === "img") {
        images += 1;
        if (!attrs.alt) throw new Error(`Description manquante : ${path}`);
        if (!checked.has(target.href)) {
          const metadata = await sharp(fileURLToPath(target)).metadata();
          if (!metadata.width || !metadata.height) {
            throw new Error(`SVG sans dimensions : ${path}`);
          }
          checked.add(target.href);
        }
      }
    }
    for (const child of node.childNodes ?? []) await visit(child, page);
  }
  for (const project of projects) {
    const page = new URL(`pages/projects/${project}.html`, root);
    await visit(parse(await readFile(page, "utf8")), page);
  }
  if (images !== projects.length) {
    throw new Error(`Attendu ${projects.length} diagrammes, trouvé ${images}`);
  }
  console.log(`Liens et SVG valides : ${fileURLToPath(root)}`);
}
