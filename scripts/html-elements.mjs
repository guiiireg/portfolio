import { parse } from "parse5";

// Les offsets conservent le document et son formatage hors des éléments ciblés.
export async function transformElements(html, render) {
  const edits = [];
  async function visit(node) {
    const attrs = Object.fromEntries(
      (node.attrs ?? []).map(({ name, value }) => [name, value]),
    );
    const replacement = await render(node, attrs);
    if (replacement !== undefined && node.sourceCodeLocation) {
      const { startOffset, endOffset } = node.sourceCodeLocation;
      edits.push({ startOffset, endOffset, replacement });
      return;
    }
    for (const child of node.childNodes ?? []) await visit(child);
  }
  await visit(parse(html, { sourceCodeLocationInfo: true }));
  for (const { startOffset, endOffset, replacement } of edits.reverse()) {
    html = html.slice(0, startOffset) + replacement + html.slice(endOffset);
  }
  return html;
}

export function textContent(node) {
  return node.nodeName === "#text"
    ? node.value
    : (node.childNodes ?? []).map(textContent).join("");
}
