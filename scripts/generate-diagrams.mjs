import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import mermaid from "mermaid";

const source = new URL("../assets/diagrams/", import.meta.url);
const output = new URL("../public/diagrams/", import.meta.url);
await mkdir(output, { recursive: true });
mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "dark",
  deterministicIds: true,
  fontFamily: "Arial, sans-serif",
  flowchart: { curve: "basis" },
});

for (const file of (await readdir(source))
  .filter((name) => name.endsWith(".mmd"))
  .sort()) {
  const name = file.slice(0, -4);
  const text = await readFile(new URL(file, source), "utf8");
  const { svg, warnings } = await mermaid.render(name, text);
  await writeFile(new URL(file, output), text);
  if (warnings?.length) throw new Error(JSON.stringify(warnings));
  // SVG généré compact : pas de reformatage manuel de cet artefact.
  const compact = svg.replace(/\r?\n\s*/g, " ");
  await writeFile(new URL(`${name}.svg`, output), `${compact}\n`);
  console.log(
    `Diagramme généré : ${fileURLToPath(new URL(`${name}.svg`, output))}`,
  );
}
