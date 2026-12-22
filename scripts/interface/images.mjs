import { transformElements } from "../html-elements.mjs";

const widths = [480, 960, 1440];
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");

export function responsiveImages(html) {
  return transformElements(html, (node, attrs) => {
    if (node.tagName !== "img") return;
    const match = attrs.src?.match(
      /^(.*\/assets\/images\/projects\/|assets\/images\/projects\/)(code-quest|exon-bot|cv-generator)\.webp$/,
    );
    if (!match) return;
    const [, directory, project] = match;
    const path = `${directory}generated/${project}`;
    const sizes = attrs.class?.includes("project-cover")
      ? "(min-width: 80rem) 40vw, (min-width: 64rem) 65vw, 100vw"
      : "(min-width: 80rem) 28vw, (min-width: 64rem) 36vw, (min-width: 44rem) 46vw, 100vw";
    const srcset = (format) =>
      widths.map((width) => `${path}-${width}.${format} ${width}w`).join(", ");
    const imageAttrs = {
      ...attrs,
      src: `${path}-960.webp`,
      srcset: srcset("webp"),
      sizes,
      width: "960",
      height: "540",
    };
    const attributes = Object.entries(imageAttrs)
      .map(([key, value]) => `${key}="${escape(value)}"`)
      .join(" ");
    return `<picture><source type="image/avif" srcset="${srcset("avif")}" sizes="${sizes}"><img ${attributes}></picture>`;
  });
}
