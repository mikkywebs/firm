"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { toLocalInputValue } from "@/lib/datetime-local";

type EventRow = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  starts_at: string;
  ends_at: string | null;
  published: boolean;
};

export default function EventForm({ event }: { event?: EventRow }) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const form = new FormData(e.currentTarget);

    const startsRaw = String(form.get("starts_at") || "");
    const endsRaw = String(form.get("ends_at") || "");
    if (!startsRaw) {
      setError("Start date and time is required.");
      setSaving(false);
      return;
    }

    const payload = {
      title: String(form.get("title")),
      description: String(form.get("description") || "") || null,
      location: String(form.get("location") || "") || null,
      starts_at: new Date(startsRaw).toISOString(),
      ends_at: endsRaw ? new Date(endsRaw).toISOString() : null,
      published: form.get("published") === "on",
    };

    const { error } = event
      ? await supabase.from("events").update(payload).eq("id", event.id)
      : await supabase.from("events").insert(payload);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin/events");
    router.refresh();
  }

  async function handleDelete() {
    if (!event || !confirm(`Remove "${event.title}"?`)) return;
    await supabase.from("events").delete().eq("id", event.id);
    router.push("/admin/events");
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
          defaultValue={event?.title}
          required
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-ink/70" htmlFor="starts_at">
            Starts
          </label>
          <input
            id="starts_at"
            name="starts_at"
            type="datetime-local"
            defaultValue={toLocalInputValue(event?.starts_at)}
            required
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-ink/70" htmlFor="ends_at">
            Ends (optional)
          </label>
          <input
            id="ends_at"
            name="ends_at"
            type="datetime-local"
            defaultValue={toLocalInputValue(event?.ends_at)}
            className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="location">
          Location
        </label>
        <input
          id="location"
          name="location"
          defaultValue={event?.location ?? ""}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          defaultValue={event?.description ?? ""}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-ink/70">
        <input type="checkbox" name="published" defaultChecked={event?.published ?? true} />
        Published on public site
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-sm bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save"}
        </button>
        {event && (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-red-700 hover:underline"
          >
            Delete event
          </button>
        )}
      </div>
    </form>
  );
}
