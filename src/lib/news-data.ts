import { createClient } from "@/lib/supabase/server";

export type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  author: string | null;
  published: boolean;
  published_at: string | null;
  featured_image_url: string | null;
  category: string | null;
  editorial_feature: string | null;
  content: string;
  seo_title: string | null;
  seo_description: string | null;
  tags: string | null;
  focus_keyword: string | null;
  secondary_keywords: string | null;
};

export type Article = ArticleSummary;

const FIELDS =
  "id, slug, title, excerpt, content, author, category, editorial_feature, featured_image_url, published, published_at, seo_title, seo_description, tags, focus_keyword, secondary_keywords";

/**
 * A post counts as live once it's marked published AND its publish date
 * has arrived (or has none set). This is what makes scheduling work: an
 * admin can flip "Published" on with a future date and the post simply
 * stays invisible until that moment passes, with nothing further to do.
 * Rows with no published_at (older posts saved before this existed)
 * still show, via the OR.
 */
function liveFilter(): string {
  return `published_at.is.null,published_at.lte.${new Date().toISOString()}`;
}

export async function getPublishedArticles(): Promise<ArticleSummary[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("articles")
      .select(FIELDS)
      .eq("published", true)
      .or(liveFilter())
      .order("published_at", { ascending: false });
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("articles")
      .select(FIELDS)
      .eq("slug", slug)
      .eq("published", true)
      .or(liveFilter())
      .single();
    return data;
  } catch {
    return null;
  }
}

/**
 * Fetches a post by slug regardless of published/scheduled state —
 * for the admin "View" link only. The caller must have already
 * confirmed the request comes from a signed-in admin; this function
 * does no auth check of its own.
 */
export async function getArticleBySlugForPreview(slug: string): Promise<Article | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("articles").select(FIELDS).eq("slug", slug).single();
    return data;
  } catch {
    return null;
  }
}

/** Other published articles in the same category, excluding the current one. */
export async function getRelatedArticles(
  currentId: string,
  category: string | null,
  limit = 4,
): Promise<ArticleSummary[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from("articles")
      .select(FIELDS)
      .eq("published", true)
      .or(liveFilter())
      .neq("id", currentId)
      .order("published_at", { ascending: false })
      .limit(limit);
    if (category) query = query.eq("category", category);
    const { data } = await query;
    if (data && data.length > 0) return data;

    // Fall back to the most recent articles overall if nothing else in
    // the same category.
    const fallback = await supabase
      .from("articles")
      .select(FIELDS)
      .eq("published", true)
      .or(liveFilter())
      .neq("id", currentId)
      .order("published_at", { ascending: false })
      .limit(limit);
    return fallback.data ?? [];
  } catch {
    return [];
  }
}
