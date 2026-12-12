import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { org } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

type Article = {
  title: string;
  content: string;
  author: string | null;
  published_at: string | null;
  featured_image_url: string | null;
  category: string | null;
};

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("articles")
      .select("title, content, author, published_at, featured_image_url, category")
      .eq("slug", slug)
      .eq("published", true)
      .single();
    return data;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  return { title: article ? `${article.title} — ${org.shortName}` : org.shortName };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {article.category && (
        <span className="text-xs uppercase tracking-wide text-burgundy">
          {article.category}
        </span>
      )}
      <h1 className="font-display mt-2 text-3xl text-ink sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-3 text-sm text-ink/50">
        {[article.author, article.published_at].filter(Boolean).join(" · ")}
      </p>
      <div className="gold-rule mt-6" />
      <div className="prose prose-neutral mt-8 max-w-none whitespace-pre-wrap leading-relaxed text-ink/90">
        {article.content}
      </div>
    </article>
  );
}
