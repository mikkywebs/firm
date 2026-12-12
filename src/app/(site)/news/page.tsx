import type { Metadata } from "next";
import Link from "next/link";
import { org } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: `News & Blog — ${org.shortName}`,
};

type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  author: string | null;
  published_at: string | null;
  featured_image_url: string | null;
  category: string | null;
};

async function getArticles(): Promise<Article[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("articles")
      .select("id, slug, title, excerpt, author, published_at, featured_image_url, category")
      .eq("published", true)
      .order("published_at", { ascending: false });
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function NewsPage() {
  const articles = await getArticles();

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">News & Blog</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
        <p className="mt-4 text-sm text-ivory-deep/80">
          Announcements, reparations-related news, research commentary and
          press releases
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        {articles.length === 0 ? (
          <p className="text-center text-sm text-ink/60">
            No articles have been published yet. Check back soon, or see
            FIRM&rsquo;s{" "}
            <Link href="/research" className="text-burgundy hover:text-plum">
              research and publications
            </Link>
            .
          </p>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group block border-b border-gold/20 pb-6"
              >
                {article.category && (
                  <span className="text-xs uppercase tracking-wide text-burgundy">
                    {article.category}
                  </span>
                )}
                <p className="font-display mt-2 text-xl text-ink group-hover:text-burgundy">
                  {article.title}
                </p>
                {article.excerpt && (
                  <p className="mt-2 text-sm text-ink/70">{article.excerpt}</p>
                )}
                <p className="mt-3 text-xs text-ink/50">
                  {[article.author, article.published_at]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
