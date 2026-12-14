import GithubSlugger from "github-slugger";

export type TocNode = {
  id: string;
  text: string;
  children: { id: string; text: string }[];
};

/** Strip inline markdown syntax (bold/italic/code/links) down to plain text. */
function plainText(line: string): string {
  return line
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // [text](url) -> text
    .replace(/[*_`]/g, "")
    .trim();
}

/**
 * Pulls headings out of the raw markdown for a Table of Contents: H2s are
 * the main sections, and any H3s under them are nested as subsections
 * (shown in the UI behind a dropdown, so a heavily-subdivided article
 * doesn't produce a huge flat list). Slugged with the same library
 * rehype-slug uses, in document order across every heading level, so the
 * ids line up with the anchors actually rendered on the page even though
 * only H2/H3 end up in the returned tree.
 */
export function extractToc(markdown: string): TocNode[] {
  const slugger = new GithubSlugger();
  const nodes: TocNode[] = [];
  let current: TocNode | null = null;

  for (const line of markdown.split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*#*$/.exec(line.trim());
    if (!match) continue;

    const depth = match[1].length;
    const text = plainText(match[2]);
    if (!text) continue;

    const id = slugger.slug(text);

    if (depth === 2) {
      current = { id, text, children: [] };
      nodes.push(current);
    } else if (depth === 3) {
      if (current) {
        current.children.push({ id, text });
      } else {
        // An H3 before any H2 has no section to nest under — surface it
        // as its own top-level entry rather than dropping it.
        nodes.push({ id, text, children: [] });
      }
    }
  }

  return nodes;
}
