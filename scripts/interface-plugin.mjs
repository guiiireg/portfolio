import { renderIcons } from "./interface/icons.mjs";
import { highlightCode } from "./interface/syntax.mjs";

export function interfacePlugin() {
  return {
    name: "portfolio-interface",
    transformIndexHtml: {
      order: "pre",
      async handler(html) {
        return highlightCode(await renderIcons(html));
      },
    },
  };
}
