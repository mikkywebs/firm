import GithubSlugger from "github-slugger";

export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

/** Strip inline markdown syntax (bold/italic/code/links) down to plain text. */
function plainText(line: string): string {
  return line
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // [text](url) -> text
    .replace(/[*_`]/g, "")
    .trim();
}

/**
 * Pulls H2/H3 headings out of the raw markdown for a Table of Contents,
 * slugging them with the same library rehype-slug uses so the ids line up
 * with the anchors actually rendered on the page. Every heading (any
 * depth) is slugged in document order, matching rehype-slug's traversal,
 * so duplicate-heading numbering (-1, -2, ...) stays in sync even though
 * only H2/H3 are returned for display.
 */
export function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];

  for (const line of markdown.split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*#*$/.exec(line.trim());
    if (!match) continue;

    const depth = match[1].length;
    const text = plainText(match[2]);
    if (!text) continue;

    const id = slugger.slug(text);
    if (depth === 2 || depth === 3) {
      items.push({ id, text, depth: depth as 2 | 3 });
    }
  }

  return items;
}
