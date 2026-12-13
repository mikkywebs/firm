import { createClient } from "@/lib/supabase/server";
import { aboutContent as fallback } from "@/lib/content";

export type AboutContent = {
  mission: string;
  vision: string;
  objectives: string;
};

const KEYS = ["about_mission", "about_vision", "about_objectives"] as const;

/**
 * Mission / Vision / Objectives for the About page. Reads the admin's
 * saved text from Supabase (site_content) when present; falls back to
 * the defaults in lib/content.ts otherwise — same pattern as leadership.
 */
export async function getAboutContent(): Promise<AboutContent> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_content")
      .select("key, value")
      .in("key", KEYS);
    if (error) throw error;

    const map = new Map((data ?? []).map((row) => [row.key, row.value]));
    return {
      mission: map.get("about_mission") || fallback.mission,
      vision: map.get("about_vision") || fallback.vision,
      objectives: map.get("about_objectives") || fallback.objectives,
    };
  } catch {
    return fallback;
  }
}
