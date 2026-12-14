import Link from "next/link";
import Image from "next/image";
import { readingTime } from "@/lib/reading-time";
import { getCategoryBySlug } from "@/lib/categories";
import { getFeatureBySlug } from "@/lib/editorial-features";
import type { ArticleSummary } from "@/lib/news-data";

export default function ArticleCard({ article }: { article: ArticleSummary }) {
  const category = getCategoryBySlug(article.category);
  const feature = getFeatureBySlug(article.editorial_feature);

  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-white transition hover:border-gold hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory-deep">
        {article.featured_image_url ? (
          <Image
            src={article.featured_image_url}
            alt={article.title}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-2xl text-plum/20">FIRM</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {(category || feature) && (
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <span className="text-xs font-semibold uppercase tracking-wider text-burgundy">
                {category.name}
              </span>
            )}
            {feature && (
              <span className="rounded-full border border-gold/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                {feature.name}
              </span>
            )}
          </div>
        )}
        <p className="font-display mt-2 text-lg leading-snug text-ink transition group-hover:text-burgundy">
          {article.title}
        </p>
        {article.excerpt && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/70">
            {article.excerpt}
          </p>
        )}
        <p className="mt-4 text-xs text-ink/50">
          {[
            article.author,
            article.published_at &&
              new Date(article.published_at).toLocaleDateString(undefined, {
                dateStyle: "medium",
              }),
            `${readingTime(article.content)} min read`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
    </Link>
  );
}
