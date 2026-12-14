import type { TocItem } from "@/lib/toc";

export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="mt-8 rounded-sm border border-gold/30 bg-ivory-deep p-6"
    >
      <p className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
        Contents
      </p>
      <ol className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "ml-4" : ""}>
            <a href={`#${item.id}`} className="text-ink/70 hover:text-burgundy">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
