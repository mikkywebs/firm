"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Faq = {
  id: string;
  question: string;
  answer: string;
  link_label: string | null;
  link_url: string | null;
  published: boolean;
  sort_order: number;
};

export default function FaqForm({ faq }: { faq?: Faq }) {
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
      question: String(form.get("question")),
      answer: String(form.get("answer")),
      link_label: String(form.get("link_label") || "") || null,
      link_url: String(form.get("link_url") || "") || null,
      published: form.get("published") === "on",
      sort_order: Number(form.get("sort_order") || 0),
    };

    const { error } = faq
      ? await supabase.from("faqs").update(payload).eq("id", faq.id)
      : await supabase.from("faqs").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin/faq");
    router.refresh();
  }

  async function handleDelete() {
    if (!faq || !confirm(`Remove "${faq.question}"?`)) return;
    await supabase.from("faqs").delete().eq("id", faq.id);
    router.push("/admin/faq");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div>
        <label className="text-sm text-ink/70" htmlFor="question">
          Question
        </label>
        <input
          id="question"
          name="question"
          defaultValue={faq?.question}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="answer">
          Answer
        </label>
        <textarea
          id="answer"
          name="answer"
          rows={5}
          defaultValue={faq?.answer}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-ink/70" htmlFor="link_label">
            Link text (optional)
          </label>
          <input
            id="link_label"
            name="link_label"
            placeholder="e.g. Read our research"
            defaultValue={faq?.link_label ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-ink/70" htmlFor="link_url">
            Link address (optional)
          </label>
          <input
            id="link_url"
            name="link_url"
            placeholder="/research or https://…"
            defaultValue={faq?.link_url ?? ""}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
      </div>
      <p className="-mt-3 text-xs text-ink/50">
        Link to a page already on the site, e.g. /about, /research,
        /category/reparations, or /blog/the-post-slug.
      </p>

      <div className="flex items-center gap-6">
        <div>
          <label className="text-sm text-ink/70" htmlFor="sort_order">
            Display order
          </label>
          <input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={faq?.sort_order ?? 0}
            className="mt-1 w-24 rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink/70">
          <input type="checkbox" name="published" defaultChecked={faq?.published ?? true} />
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
        {faq && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-700 hover:underline"
          >
            Delete question
          </button>
        )}
      </div>
    </form>
  );
}
