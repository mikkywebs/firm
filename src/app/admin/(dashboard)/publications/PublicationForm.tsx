"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Publication = {
  id: string;
  title: string;
  author: string | null;
  year: string | null;
  url: string | null;
  summary: string | null;
  published: boolean;
  sort_order: number;
};

export default function PublicationForm({ publication }: { publication?: Publication }) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const form = new FormData(e.currentTarget);

    const payload = {
      title: String(form.get("title")),
      author: String(form.get("author") || "") || null,
      year: String(form.get("year") || "") || null,
      url: String(form.get("url") || "") || null,
      summary: String(form.get("summary") || "") || null,
      published: form.get("published") === "on",
      sort_order: Number(form.get("sort_order") || 0),
    };

    const { error } = publication
      ? await supabase.from("publications").update(payload).eq("id", publication.id)
      : await supabase.from("publications").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin/publications");
    router.refresh();
  }

  async function handleDelete() {
    if (!publication || !confirm(`Remove "${publication.title}"?`)) return;
    await supabase.from("publications").delete().eq("id", publication.id);
    router.push("/admin/publications");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div>
        <label className="text-sm text-ink/70" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={publication?.title}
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
            defaultValue={publication?.author ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-ink/70" htmlFor="year">
            Year
          </label>
          <input
            id="year"
            name="year"
            defaultValue={publication?.year ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="url">
          Link (optional)
        </label>
        <input
          id="url"
          name="url"
          type="url"
          placeholder="https://…"
          defaultValue={publication?.url ?? ""}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="summary">
          Summary (optional)
        </label>
        <textarea
          id="summary"
          name="summary"
          rows={4}
          defaultValue={publication?.summary ?? ""}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-6">
        <div>
          <label className="text-sm text-ink/70" htmlFor="sort_order">
            Display order
          </label>
          <input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={publication?.sort_order ?? 0}
            className="mt-1 w-24 rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink/70">
          <input type="checkbox" name="published" defaultChecked={publication?.published ?? true} />
          Published on public site
        </label>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-sm bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save"}
        </button>
        {publication && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-700 hover:underline"
          >
            Delete publication
          </button>
        )}
      </div>
    </form>
  );
}
