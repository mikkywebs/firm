import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ArticleForm from "../ArticleForm";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: article } = await supabase
    .from("articles")
    .select(
      "id, slug, title, excerpt, content, author, category, editorial_feature, featured_image_url, published, published_at, seo_title, seo_description, tags, focus_keyword, secondary_keywords",
    )
    .eq("id", id)
    .single();

  if (!article) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Edit Post</h1>
      <div className="mt-6">
        <ArticleForm article={article} />
      </div>
    </div>
  );
}
