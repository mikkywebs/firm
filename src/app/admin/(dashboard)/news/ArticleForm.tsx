"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/slugify";
import { toLocalInputValue } from "@/lib/datetime-local";
import { categories } from "@/lib/categories";
import { editorialFeatures } from "@/lib/editorial-features";

type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  author: string | null;
  category: string | null;
  editorial_feature: string | null;
  featured_image_url: string | null;
  published: boolean;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  tags: string | null;
  focus_keyword: string | null;
  secondary_keywords: string | null;
};

/** Live character count under a field, with a colour cue once it runs past the recommended length. */
function CharCount({ length, recommended }: { length: number; recommended: number }) {
  const over = length > recommended;
  return (
    <p className={`mt-1 text-xs ${over ? "text-burgundy" : "text-ink/40"}`}>
      {length}/{recommended} characters{over ? " — longer than recommended" : ""}
    </p>
  );
}

export default function ArticleForm({ article }: { article?: Article }) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState(article?.featured_image_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [excerptLength, setExcerptLength] = useState(article?.excerpt?.length ?? 0);
  const [seoTitleLength, setSeoTitleLength] = useState(article?.seo_title?.length ?? 0);
  const [seoDescLength, setSeoDescLength] = useState(article?.seo_description?.length ?? 0);
  const [featureSlug, setFeatureSlug] = useState(article?.editorial_feature ?? "");
  const featurePurpose = editorialFeatures.find((f) => f.slug === featureSlug)?.purpose;

  async function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const path = `${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from("article-images")
      .upload(path, file, { upsert: true });
    if (uploadError) {
      setError(`Image upload failed: ${uploadError.message}`);
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from("article-images").getPublicUrl(path);
    setImageUrl(data.publicUrl);
    setUploading(false);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title"));
    const published = form.get("published") === "on";
    const publishedAtRaw = String(form.get("published_at") || "");

    const payload = {
      slug: article?.slug || slugify(title),
      title,
      excerpt: String(form.get("excerpt") || "") || null,
      content: String(form.get("content") || ""),
      author: String(form.get("author") || "") || null,
      category: String(form.get("category") || "") || null,
      editorial_feature: String(form.get("editorial_feature") || "") || null,
      featured_image_url: imageUrl || null,
      seo_title: String(form.get("seo_title") || "") || null,
      seo_description: String(form.get("seo_description") || "") || null,
      tags: String(form.get("tags") || "") || null,
      focus_keyword: String(form.get("focus_keyword") || "") || null,
      secondary_keywords: String(form.get("secondary_keywords") || "") || null,
      published,
      published_at: publishedAtRaw
        ? new Date(publishedAtRaw).toISOString()
        : published
          ? new Date().toISOString()
          : null,
    };

    const { error } = article
      ? await supabase.from("articles").update(payload).eq("id", article.id)
      : await supabase.from("articles").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin/news");
    router.refresh();
  }

  async function handleDelete() {
    if (!article || !confirm(`Remove "${article.title}"?`)) return;
    await supabase.from("articles").delete().eq("id", article.id);
    router.push("/admin/news");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      {article && (
        <Link
          href={`/blog/${article.slug}?preview=1`}
          target="_blank"
          rel="noopener"
          className="inline-block text-sm text-burgundy hover:text-plum"
        >
          View / preview this post ↗
        </Link>
      )}

      <div className="flex items-center gap-4">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt=""
            width={120}
            height={80}
            className="h-20 w-28 rounded-sm border border-gold/30 object-cover"
          />
        ) : (
          <div className="h-20 w-28 rounded-sm border border-gold/30 bg-ivory-deep" />
        )}
        <div>
          <label className="block text-sm text-ink/70">Featured image (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            disabled={uploading}
            className="mt-1 text-sm"
          />
          {uploading && <p className="text-xs text-ink/50">Uploading…</p>}
        </div>
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={article?.title}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-ink/70" htmlFor="author">
            Author
          </label>
          <input
            id="author"
            name="author"
            defaultValue={article?.author ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-ink/70" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            name="category"
            defaultValue={article?.category ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          >
            <option value="">— Select a category —</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="editorial_feature">
          Editorial feature (optional)
        </label>
        <p className="mt-1 text-xs text-ink/50">
          A recurring column this post belongs to, independent of its category.
        </p>
        <select
          id="editorial_feature"
          name="editorial_feature"
          value={featureSlug}
          onChange={(e) => setFeatureSlug(e.target.value)}
          className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        >
          <option value="">— None —</option>
          {editorialFeatures.map((f) => (
            <option key={f.slug} value={f.slug}>
              {f.name}
            </option>
          ))}
        </select>
        {featurePurpose && <p className="mt-1 text-xs text-ink/40">{featurePurpose}</p>}
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="excerpt">
          Short summary (optional)
        </label>
        <p className="mt-1 text-xs text-ink/50">
          Shown on the News listing cards and as a pull-quote on the post itself.
        </p>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={2}
          defaultValue={article?.excerpt ?? ""}
          onChange={(e) => setExcerptLength(e.target.value.length)}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
        <CharCount length={excerptLength} recommended={200} />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="content">
          Content
        </label>
        <p className="mt-1 text-xs text-ink/50">
          Leave a blank line between paragraphs. Markdown is supported:{" "}
          <code className="rounded-sm bg-ivory-deep px-1">## Heading</code>,{" "}
          <code className="rounded-sm bg-ivory-deep px-1">### Subheading</code> (headings
          automatically build the Table of Contents),{" "}
          <code className="rounded-sm bg-ivory-deep px-1">- item</code> for bullet lists,{" "}
          <code className="rounded-sm bg-ivory-deep px-1">**bold**</code>, and{" "}
          <code className="rounded-sm bg-ivory-deep px-1">[text](url)</code> for links. Don&rsquo;t
          put a backslash before any of these symbols.
        </p>
        <textarea
          id="content"
          name="content"
          rows={14}
          defaultValue={article?.content ?? ""}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div className="rounded-sm border border-gold/30 bg-ivory-deep p-4">
        <h2 className="font-display text-sm uppercase tracking-[0.15em] text-burgundy">
          Search & Social Appearance
        </h2>
        <p className="mt-1 text-xs text-ink/50">
          Optional — controls how this post looks in Google and when shared.
          Leave blank to fall back to the title and short summary above.
        </p>

        <div className="mt-4 space-y-4">
          <div>
            <label className="text-sm text-ink/70" htmlFor="seo_title">
              SEO title
            </label>
            <input
              id="seo_title"
              name="seo_title"
              defaultValue={article?.seo_title ?? ""}
              onChange={(e) => setSeoTitleLength(e.target.value.length)}
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
            <CharCount length={seoTitleLength} recommended={60} />
          </div>

          <div>
            <label className="text-sm text-ink/70" htmlFor="seo_description">
              SEO description
            </label>
            <textarea
              id="seo_description"
              name="seo_description"
              rows={2}
              defaultValue={article?.seo_description ?? ""}
              onChange={(e) => setSeoDescLength(e.target.value.length)}
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
            <CharCount length={seoDescLength} recommended={160} />
          </div>

          <div>
            <label className="text-sm text-ink/70" htmlFor="focus_keyword">
              Main keyword
            </label>
            <p className="mt-1 text-xs text-ink/50">
              The single phrase you most want this post to be found for.
            </p>
            <input
              id="focus_keyword"
              name="focus_keyword"
              defaultValue={article?.focus_keyword ?? ""}
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-ink/70" htmlFor="secondary_keywords">
              Other keywords
            </label>
            <p className="mt-1 text-xs text-ink/50">Comma-separated.</p>
            <input
              id="secondary_keywords"
              name="secondary_keywords"
              defaultValue={article?.secondary_keywords ?? ""}
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-ink/70" htmlFor="tags">
              Tags
            </label>
            <p className="mt-1 text-xs text-ink/50">
              Comma-separated. Shown as labels at the bottom of the post.
            </p>
            <input
              id="tags"
              name="tags"
              defaultValue={article?.tags ?? ""}
              className="mt-1 w-full rounded-sm border border-gold/40 bg-white px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-ink/70" htmlFor="published_at">
            Publish date
          </label>
          <input
            id="published_at"
            name="published_at"
            type="datetime-local"
            defaultValue={toLocalInputValue(article?.published_at)}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
          <p className="mt-1 text-xs text-ink/50">
            Leave blank to use the moment you publish. Set a future date and time to
            schedule this post &mdash; with &ldquo;Published&rdquo; checked, it stays
            hidden from the public site until then and appears automatically, no
            further action needed.
          </p>
        </div>
        <label className="mt-6 flex items-center gap-2 text-sm text-ink/70">
          <input type="checkbox" name="published" defaultChecked={article?.published ?? false} />
          Published (or scheduled, if the date above is in the future)
        </label>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-sm bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save"}
        </button>
        {article && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-700 hover:underline"
          >
            Delete post
          </button>
        )}
      </div>
    </form>
  );
}
