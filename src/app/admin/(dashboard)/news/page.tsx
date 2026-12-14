import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { describeError } from "@/lib/describe-error";
import { getCategoryBySlug } from "@/lib/categories";
import { getFeatureBySlug } from "@/lib/editorial-features";

type ArticleRow = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  editorial_feature: string | null;
  published: boolean;
  published_at: string | null;
};

function statusOf(a: ArticleRow): { label: string; className: string } {
  if (!a.published) return { label: "Draft", className: "text-ink/40" };
  if (a.published_at && new Date(a.published_at).getTime() > Date.now()) {
    return { label: "Scheduled", className: "text-gold" };
  }
  return { label: "Published", className: "text-burgundy" };
}

async function getArticles(): Promise<{
  items: ArticleRow[];
  configured: boolean;
  errorMessage?: string;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("articles")
      .select("id, slug, title, category, editorial_feature, published, published_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return { items: data ?? [], configured: true };
  } catch (err) {
    return { items: [], configured: false, errorMessage: describeError(err) };
  }
}

export default async function AdminNewsPage() {
  const { items, configured, errorMessage } = await getArticles();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-ink">News & Blog</h1>
        <Link
          href="/admin/news/new"
          className="rounded-sm bg-burgundy px-4 py-2 text-sm text-ivory hover:bg-burgundy-deep"
        >
          Add Post
        </Link>
      </div>

      {!configured && (
        <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          <p>Couldn&rsquo;t load posts from Supabase.</p>
          {errorMessage && (
            <p className="mt-2 font-mono text-xs text-ink/50">Details: {errorMessage}</p>
          )}
        </div>
      )}

      {configured && items.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">No posts yet. Add the first one above.</p>
      )}

      <div className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
        {items.map((a) => (
          <div key={a.id} className="flex items-center justify-between gap-3 py-3 hover:bg-white">
            <Link href={`/admin/news/${a.id}`} className="min-w-0 flex-1">
              <p className="truncate text-sm text-ink">{a.title}</p>
              <p className="text-xs text-ink/50">
                {getCategoryBySlug(a.category)?.name ?? "Uncategorized"}
                {getFeatureBySlug(a.editorial_feature) && (
                  <> · {getFeatureBySlug(a.editorial_feature)?.name}</>
                )}
                {a.published_at
                  ? ` · ${new Date(a.published_at).toLocaleDateString(undefined, {
                      dateStyle: "medium",
                    })}`
                  : ""}
              </p>
            </Link>
            <div className="flex flex-none items-center gap-4">
              <Link
                href={`/news/${a.slug}?preview=1`}
                target="_blank"
                rel="noopener"
                className="text-xs text-burgundy hover:text-plum"
              >
                View ↗
              </Link>
              <span className={`text-xs ${statusOf(a).className}`}>{statusOf(a).label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
