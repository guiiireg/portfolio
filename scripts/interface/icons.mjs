import { ArrowRight, ArrowUpRight, Menu, Plus, X } from "lucide";
import { textContent, transformElements } from "../html-elements.mjs";

const icons = new Map([
  ["→", ArrowRight],
  ["↗", ArrowUpRight],
  ["☰", Menu],
  ["+", Plus],
  ["×", X],
]);

export function renderIcons(html) {
  return transformElements(html, (node, attrs) => {
    if (node.tagName !== "span" || attrs["aria-hidden"] !== "true") return;
    const icon = icons.get(textContent(node).trim());
    if (!icon) return;
    const paths = icon.map(([tag, properties]) => {
      const attributes = Object.entries(properties)
        .map(([key, value]) => `${key}="${value}"`)
        .join(" ");
      return `<${tag} ${attributes}></${tag}>`;
    });
    const svg = `<svg class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths.join("")}</svg>`;
    const className = attrs.class ? ` class="${attrs.class}"` : "";
    return `<span${className} aria-hidden="true">${svg}</span>`;
  });
}
