import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { org } from "@/lib/content";
import { getCategoryBySlug } from "@/lib/categories";
import { getFeatureBySlug } from "@/lib/editorial-features";
import { getArticleBySlug, getArticleBySlugForPreview, getRelatedArticles } from "@/lib/news-data";
import { readingTime } from "@/lib/reading-time";
import { extractToc } from "@/lib/toc";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import SocialShareButtons from "@/components/article/SocialShareButtons";
import RelatedArticles from "@/components/article/RelatedArticles";
import TableOfContents from "@/components/article/TableOfContents";
import EditLink from "@/components/admin/EditLink";
import Reveal from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: org.shortName };

  const title = article.seo_title || article.title;
  const description = article.seo_description || article.excerpt || undefined;
  const keywords = [article.focus_keyword, article.secondary_keywords]
    .filter(Boolean)
    .join(", ");

  return {
    title: `${title} — ${org.shortName}`,
    description,
    keywords: keywords || undefined,
    openGraph: {
      title,
      description,
      type: "article",
      images: article.featured_image_url ? [article.featured_image_url] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const isAdmin = await isAdminAuthenticated();

  let article = await getArticleBySlug(slug);
  let isPreview = false;
  if (!article && preview === "1" && isAdmin) {
    article = await getArticleBySlugForPreview(slug);
    isPreview = true;
  }
  if (!article) notFound();

  const related = await getRelatedArticles(article.id, article.category);
  const category = getCategoryBySlug(article.category);
  const feature = getFeatureBySlug(article.editorial_feature);
  const minutes = readingTime(article.content);
  const toc = extractToc(article.content);
  const tags = (article.tags ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {isPreview && (
        <div className="mb-6 rounded-sm border border-gold/50 bg-gold/10 px-4 py-3 text-sm text-ink/80">
          <strong className="text-burgundy">Preview</strong> &mdash; this post is{" "}
          {article.published ? "scheduled and not yet" : "a draft and not"} visible to the
          public. Only you can see this page.
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <Link href="/blog" className="text-sm text-burgundy hover:text-plum">
          ← Back to Blog
        </Link>
        {isAdmin && <EditLink href={`/admin/news/${article.id}`} />}
      </div>

      <Reveal className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          {category && (
            <Link
              href={`/category/${category.slug}`}
              className="rounded-full bg-burgundy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ivory transition hover:bg-burgundy-deep"
            >
              {category.name}
            </Link>
          )}
          {feature && (
            <span className="rounded-full border border-gold/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              {feature.name}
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
          <SocialShareButtons title={article.title} path={`/blog/${article.slug}`} />
        </div>
      </Reveal>

      {article.featured_image_url && (
        <Reveal className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-gold/30 bg-ivory-deep">
          <Image
            src={article.featured_image_url}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </Reveal>
      )}

      <TableOfContents items={toc} />

      <Reveal className="prose-firm mt-10 text-ink/90">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
          {article.content}
        </ReactMarkdown>
      </Reveal>

      {tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gold/40 bg-ivory-deep px-3 py-1 text-xs text-ink/60"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-10 flex items-center justify-between border-t border-gold/20 pt-6">
        <span className="text-sm text-ink/60">Share this article</span>
        <SocialShareButtons title={article.title} path={`/blog/${article.slug}`} />
      </div>

      <RelatedArticles articles={related} />
    </article>
  );
}
