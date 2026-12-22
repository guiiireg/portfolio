import { renderIcons } from "./interface/icons.mjs";
import { responsiveImages } from "./interface/images.mjs";
import { highlightCode } from "./interface/syntax.mjs";

export function interfacePlugin() {
  return {
    name: "portfolio-interface",
    transformIndexHtml: {
      order: "pre",
      async handler(html) {
        return highlightCode(await renderIcons(await responsiveImages(html)));
      },
    },
  };
}
