import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { org } from "@/lib/content";
import { getCategoryBySlug } from "@/lib/categories";
import { getPublishedArticles } from "@/lib/news-data";
import ArticleCard from "@/components/article/ArticleCard";
import Reveal from "@/components/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: org.shortName };

  return {
    title: category.seoTitle,
    description: category.metaDescription,
    openGraph: {
      title: category.seoTitle,
      description: category.metaDescription,
      type: "website",
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const articles = (await getPublishedArticles()).filter((a) => a.category === slug);

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
          News &amp; Blog Category
        </p>
        <h1 className="font-display mt-3 text-3xl sm:text-4xl">{category.name}</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <Reveal>
          <p className="prose-firm mx-auto max-w-2xl text-center text-ink/70">
            {category.description}
          </p>
        </Reveal>

        <div className="mt-12">
          {articles.length === 0 ? (
            <p className="text-center text-sm text-ink/60">
              No articles have been published in this category yet. Check back soon, or
              browse{" "}
              <Link href="/news" className="text-burgundy hover:text-plum">
                all News &amp; Blog posts
              </Link>
              .
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, i) => (
                <Reveal key={article.id} delay={Math.min(i * 0.06, 0.3)}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <Link href="/news" className="text-sm text-burgundy hover:text-plum">
            ← All News &amp; Blog posts
          </Link>
        </div>
      </section>
    </>
  );
}
