import { renderIcons } from "./interface/icons.mjs";
import { responsiveImages } from "./interface/images.mjs";
import { highlightCode } from "./interface/syntax.mjs";

export function interfacePlugin() {
  return {
    name: "portfolio-interface",
    transformIndexHtml: {
      order: "pre",
      async handler(html) {
        // Chemins physiques dans les sources, chemins publics quand Vite sert les pages.
        html = html.replaceAll("../../public/diagrams/", "/diagrams/");
        return highlightCode(await renderIcons(await responsiveImages(html)));
      },
    },
  };
}
