import { createHighlighter } from "shiki";
import { textContent, transformElements } from "../html-elements.mjs";

let highlighter;

export async function highlightCode(html) {
  if (!html.includes("data-language=")) return html;
  highlighter ??= createHighlighter({
    themes: ["github-light"],
    langs: ["shellscript"],
  });
  const syntax = await highlighter;
  return transformElements(html, (node, attrs) => {
    if (node.tagName !== "pre" || !attrs["data-language"]) return;
    return syntax.codeToHtml(textContent(node).trim(), {
      lang: attrs["data-language"],
      theme: "github-light",
      transformers: [
        {
          pre(element) {
            element.properties.tabindex = 0;
            element.properties["aria-label"] = "Commande à exécuter";
          },
        },
      ],
    });
  });
}
