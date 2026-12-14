import Link from "next/link";
import Image from "next/image";
import type { ArticleSummary } from "@/lib/news-data";

export default function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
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
        <p className="font-display text-lg leading-snug text-ink transition group-hover:text-burgundy">
          {article.title}
        </p>
      </div>
    </Link>
  );
}
