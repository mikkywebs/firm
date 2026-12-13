import ArticleCard from "./ArticleCard";
import type { ArticleSummary } from "@/lib/news-data";

export default function RelatedArticles({ articles }: { articles: ArticleSummary[] }) {
  if (articles.length === 0) return null;

  return (
    <div className="mt-16 border-t border-gold/20 pt-10">
      <h2 className="font-display text-xl text-ink">More from FIRM</h2>
      <div className="gold-rule mt-4" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
