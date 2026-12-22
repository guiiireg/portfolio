import { mkdir, stat } from "node:fs/promises";
import sharp from "sharp";

const source = new URL("../assets/images/projects/", import.meta.url);
const output = new URL("generated/", source);
const projects = ["code-quest", "exon-bot", "cv-generator"];
await mkdir(output, { recursive: true });

for (const project of projects) {
  const original = new URL(`${project}.webp`, source);
  const originalSize = (await stat(original)).size;
  for (const width of [480, 960, 1440]) {
    for (const format of ["webp", "avif"]) {
      const image = sharp(original.pathname).resize({
        width,
        withoutEnlargement: true,
      });
      const { size } = await image
        .toFormat(format, { quality: format === "avif" ? 55 : 78, effort: 4 })
        .toFile(new URL(`${project}-${width}.${format}`, output).pathname);
      console.log(
        `${project} ${width}px ${format} : ${size} octets (source ${originalSize})`,
      );
    }
  }
}
