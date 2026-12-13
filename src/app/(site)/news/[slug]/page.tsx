import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { org } from "@/lib/content";
import { getArticleBySlug, getRelatedArticles } from "@/lib/news-data";
import { readingTime } from "@/lib/reading-time";
import SocialShareButtons from "@/components/article/SocialShareButtons";
import RelatedArticles from "@/components/article/RelatedArticles";
import Reveal from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return {
    title: article ? `${article.title} — ${org.shortName}` : org.shortName,
    description: article?.excerpt ?? undefined,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article.id, article.category);
  const minutes = readingTime(article.content);
  const paragraphs = article.content.split(/\n{2,}/).filter((p) => p.trim());

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/news" className="text-sm text-burgundy hover:text-plum">
        ← Back to News & Blog
      </Link>

      <Reveal className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          {article.category && (
            <span className="rounded-full bg-burgundy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ivory">
              {article.category}
            </span>
          )}
          <span className="text-xs font-medium text-ink/50">{minutes} min read</span>
        </div>

        <h1 className="font-display mt-4 text-3xl leading-tight text-ink sm:text-4xl">
          {article.title}
        </h1>

        {article.excerpt && (
          <p className="prose-firm mt-5 border-l-4 border-gold pl-4 text-ink/70">
            {article.excerpt}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-gold/20 py-4">
          <p className="text-sm text-ink/60">
            {[
              article.author ? `By ${article.author}` : "By FIRM",
              article.published_at &&
                new Date(article.published_at).toLocaleDateString(undefined, {
                  dateStyle: "long",
                }),
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <SocialShareButtons title={article.title} path={`/news/${article.slug}`} />
        </div>
      </Reveal>

      {article.featured_image_url && (
        <Reveal className="relative mt-8 aspect-video w-full overflow-hidden rounded-sm border border-gold/30 bg-ivory-deep">
          <Image
            src={article.featured_image_url}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </Reveal>
      )}

      <Reveal className="prose-firm mt-10 text-ink/90">
        {paragraphs.map((p, i) => (
          <p key={i} className={i > 0 ? "mt-6" : ""}>
            {p}
          </p>
        ))}
      </Reveal>

      <div className="mt-10 flex items-center justify-between border-t border-gold/20 pt-6">
        <span className="text-sm text-ink/60">Share this article</span>
        <SocialShareButtons title={article.title} path={`/news/${article.slug}`} />
      </div>

      <RelatedArticles articles={related} />
    </article>
  );
}
