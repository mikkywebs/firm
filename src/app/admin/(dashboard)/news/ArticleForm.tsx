"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/slugify";
import { toLocalInputValue } from "@/lib/datetime-local";

type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  author: string | null;
  category: string | null;
  featured_image_url: string | null;
  published: boolean;
  published_at: string | null;
};

const CATEGORIES = ["Announcement", "News", "Research Commentary", "Press Release"];

export default function ArticleForm({ article }: { article?: Article }) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState(article?.featured_image_url ?? "");
  const [uploading, setUploading] = useState(false);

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
      featured_image_url: imageUrl || null,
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
          <input
            id="category"
            name="category"
            list="category-options"
            defaultValue={article?.category ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
          <datalist id="category-options">
            {CATEGORIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="excerpt">
          Excerpt (optional)
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={2}
          defaultValue={article?.excerpt ?? ""}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="content">
          Content
        </label>
        <p className="mt-1 text-xs text-ink/50">Leave a blank line between paragraphs.</p>
        <textarea
          id="content"
          name="content"
          rows={14}
          defaultValue={article?.content ?? ""}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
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
          <p className="mt-1 text-xs text-ink/50">Leave blank to use the moment you publish.</p>
        </div>
        <label className="mt-6 flex items-center gap-2 text-sm text-ink/70">
          <input type="checkbox" name="published" defaultChecked={article?.published ?? false} />
          Published on public site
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
