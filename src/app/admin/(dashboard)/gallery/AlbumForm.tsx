"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Album = { id: string; title: string; published: boolean };

export default function AlbumForm({ album }: { album?: Album }) {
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
      published: form.get("published") === "on",
    };

    if (album) {
      const { error } = await supabase.from("gallery_albums").update(payload).eq("id", album.id);
      setSaving(false);
      if (error) {
        setError(error.message);
        return;
      }
      router.refresh();
    } else {
      const { data, error } = await supabase
        .from("gallery_albums")
        .insert(payload)
        .select("id")
        .single();
      setSaving(false);
      if (error) {
        setError(error.message);
        return;
      }
      router.push(`/admin/gallery/${data.id}`);
      router.refresh();
    }
  }

  async function handleDelete() {
    if (!album || !confirm(`Remove the album "${album.title}" and all its photos?`)) return;
    await supabase.from("gallery_albums").delete().eq("id", album.id);
    router.push("/admin/gallery");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div>
        <label className="text-sm text-ink/70" htmlFor="title">
          Album title
        </label>
        <input
          id="title"
          name="title"
          defaultValue={album?.title}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-ink/70">
        <input type="checkbox" name="published" defaultChecked={album?.published ?? true} />
        Published on public site
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-sm bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : album ? "Save" : "Create album"}
        </button>
        {album && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-700 hover:underline"
          >
            Delete album
          </button>
        )}
      </div>
    </form>
  );
}
