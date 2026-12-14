import { createClient } from "@/lib/supabase/server";

export type SectionVisibility = {
  hasNews: boolean;
  hasEvents: boolean;
  hasGallery: boolean;
  hasFaq: boolean;
};

const empty: SectionVisibility = {
  hasNews: false,
  hasEvents: false,
  hasGallery: false,
  hasFaq: false,
};

/**
 * Which admin-populated sections currently have at least one published
 * item. Used to hide nav links and homepage sections for content that
 * hasn't been added yet, rather than showing an empty/"coming soon" state.
 */
export async function getSectionVisibility(): Promise<SectionVisibility> {
  try {
    const supabase = await createClient();

    const [articles, events, albums, faqs] = await Promise.all([
      supabase.from("articles").select("id", { count: "exact", head: true }).eq("published", true),
      supabase.from("events").select("id", { count: "exact", head: true }).eq("published", true),
      supabase.from("gallery_albums").select("id", { count: "exact", head: true }).eq("published", true),
      supabase.from("faqs").select("id", { count: "exact", head: true }).eq("published", true),
    ]);

    return {
      hasNews: (articles.count ?? 0) > 0,
      hasEvents: (events.count ?? 0) > 0,
      hasGallery: (albums.count ?? 0) > 0,
      hasFaq: (faqs.count ?? 0) > 0,
    };
  } catch {
    return empty;
  }
}
