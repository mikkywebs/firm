"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  intro: string;
  mission: string;
  vision: string;
  objectives: string;
};

export default function AboutForm({ intro, mission, vision, objectives }: Props) {
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);
    const form = new FormData(e.currentTarget);

    const rows = [
      { key: "about_intro", value: String(form.get("intro") ?? "") },
      { key: "about_mission", value: String(form.get("mission") ?? "") },
      { key: "about_vision", value: String(form.get("vision") ?? "") },
      { key: "about_objectives", value: String(form.get("objectives") ?? "") },
    ];

    const { error } = await supabase.from("site_content").upsert(rows, { onConflict: "key" });
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-6">
      <div>
        <label className="text-sm text-ink/70" htmlFor="intro">
          Introduction
        </label>
        <p className="mt-1 text-xs text-ink/50">
          The opening paragraph at the top of the About page, above Mission.
        </p>
        <textarea
          id="intro"
          name="intro"
          rows={5}
          defaultValue={intro}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="mission">
          Mission
        </label>
        <textarea
          id="mission"
          name="mission"
          rows={4}
          defaultValue={mission}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="vision">
          Vision
        </label>
        <textarea
          id="vision"
          name="vision"
          rows={4}
          defaultValue={vision}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-ink/70" htmlFor="objectives">
          Objectives
        </label>
        <p className="mt-1 text-xs text-ink/50">
          One objective per line — each line becomes its own bullet point on
          the About page. A single line is shown as one paragraph instead.
        </p>
        <textarea
          id="objectives"
          name="objectives"
          rows={6}
          defaultValue={objectives}
          className="mt-1 w-full rounded-sm border border-gold/40 px-3 py-2 text-sm focus:border-burgundy focus:outline-none"
        />
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}
      {saved && (
        <p className="text-sm text-burgundy">Saved — live on the About page now.</p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="rounded-sm bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-deep disabled:opacity-60"
      >
        {saving ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
