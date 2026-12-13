import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { describeError } from "@/lib/describe-error";

type Publication = {
  id: string;
  title: string;
  author: string | null;
  year: string | null;
  published: boolean;
};

async function getPublications(): Promise<{
  items: Publication[];
  configured: boolean;
  errorMessage?: string;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("publications")
      .select("id, title, author, year, published")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return { items: data ?? [], configured: true };
  } catch (err) {
    return { items: [], configured: false, errorMessage: describeError(err) };
  }
}

export default async function AdminPublicationsPage() {
  const { items, configured, errorMessage } = await getPublications();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-ink">Publications</h1>
        <Link
          href="/admin/publications/new"
          className="rounded-sm bg-burgundy px-4 py-2 text-sm text-ivory hover:bg-burgundy-deep"
        >
          Add Publication
        </Link>
      </div>

      {!configured && (
        <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          <p>Couldn&rsquo;t load publications from Supabase.</p>
          {errorMessage && (
            <p className="mt-2 font-mono text-xs text-ink/50">Details: {errorMessage}</p>
          )}
        </div>
      )}

      {configured && items.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">
          No publications yet. Add the first one above.
        </p>
      )}

      <div className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
        {items.map((p) => (
          <Link
            key={p.id}
            href={`/admin/publications/${p.id}`}
            className="flex items-center justify-between py-3 hover:bg-white"
          >
            <div>
              <p className="text-sm text-ink">{p.title}</p>
              <p className="text-xs text-ink/50">
                {[p.author, p.year].filter(Boolean).join(", ")}
              </p>
            </div>
            <span className={`text-xs ${p.published ? "text-burgundy" : "text-ink/40"}`}>
              {p.published ? "Published" : "Draft"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
