import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { org } from "@/lib/content";
import { getCategoryBySlug } from "@/lib/categories";
import { getPublishedArticles } from "@/lib/news-data";
import { readingTime } from "@/lib/reading-time";
import ArticleCard from "@/components/article/ArticleCard";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `News & Blog — ${org.shortName}`,
};

export default async function NewsPage() {
  const articles = await getPublishedArticles();
  const activeCategories = Array.from(
    new Set(
      articles.map((a) => a.category).filter((c): c is string => Boolean(c)),
    ),
  )
    .map((slug) => getCategoryBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const [featured, ...rest] = articles;
  const featuredCategory = featured
    ? getCategoryBySlug(featured.category)
    : undefined;

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">News & Blog</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
        <p className="mt-4 text-sm uppercase tracking-[0.2em] text-gold-light">
          Research, Education & Advocacy
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <p className="prose-firm mx-auto max-w-2xl text-center text-ink/70">
            FIRM&rsquo;s News &amp; Blog brings together in-depth research,
            accessible explainers and policy advocacy on reparations, historical
            justice and Indigenous rights &mdash; across Nigeria-Biafra and
            beyond. Browse by category to go straight to the subject
            you&rsquo;re interested in.
          </p>
        </Reveal>

        <div className="mt-12">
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
            <>
              {activeCategories.length > 1 && (
                <div className="mb-10 flex flex-wrap items-center gap-2">
                  {activeCategories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      className="rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink/70 transition hover:border-burgundy hover:text-burgundy"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}

              {featured && (
                <Reveal>
                  <Link
                    href={`/news/${featured.slug}`}
                    className="group mb-12 grid gap-6 overflow-hidden rounded-sm border border-gold/30 bg-white sm:grid-cols-2"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-deep sm:aspect-auto">
                      {featured.featured_image_url ? (
                        <Image
                          src={featured.featured_image_url}
                          alt={featured.title}
                          fill
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="font-display text-3xl text-plum/20">
                            FIRM
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:p-8">
                      {featuredCategory && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
                          {featuredCategory.name}
                        </span>
                      )}
                      <p className="font-display mt-3 text-2xl leading-snug text-ink group-hover:text-burgundy sm:text-3xl">
                        {featured.title}
                      </p>
                      {featured.excerpt && (
                        <p className="prose-firm mt-4 line-clamp-3 text-ink/70">
                          {featured.excerpt}
                        </p>
                      )}
                      <p className="mt-5 text-xs text-ink/50">
                        {[
                          featured.author,
                          featured.published_at &&
                            new Date(featured.published_at).toLocaleDateString(
                              undefined,
                              {
                                dateStyle: "long",
                              },
                            ),
                          `${readingTime(featured.content)} min read`,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              )}

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article, i) => (
                  <Reveal key={article.id} delay={Math.min(i * 0.06, 0.3)}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
