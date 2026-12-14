import { ChevronDown } from "lucide-react";
import type { TocNode } from "@/lib/toc";

export default function TableOfContents({ items }: { items: TocNode[] }) {
  const totalHeadings = items.reduce((count, item) => count + 1 + item.children.length, 0);
  if (totalHeadings < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="mt-8 rounded-sm border border-gold/30 bg-ivory-deep p-6"
    >
      <p className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
        Contents
      </p>
      <ol className="mt-4 space-y-1 text-sm">
        {items.map((item) =>
          item.children.length > 0 ? (
            <li key={item.id}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center gap-1.5 py-0.5 marker:content-none [&::-webkit-details-marker]:hidden">
                  <a href={`#${item.id}`} className="text-ink/70 hover:text-burgundy">
                    {item.text}
                  </a>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-ink/40 transition-transform group-open:rotate-180" />
                </summary>
                <ol className="ml-1 mt-1 space-y-1 border-l border-gold/30 pl-3">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <a href={`#${child.id}`} className="text-ink/60 hover:text-burgundy">
                        {child.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            </li>
          ) : (
            <li key={item.id} className="py-0.5">
              <a href={`#${item.id}`} className="text-ink/70 hover:text-burgundy">
                {item.text}
              </a>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
