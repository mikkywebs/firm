import { createClient } from "@/lib/supabase/server";
import { leadership as fallbackLeadership, type LeadershipMember } from "@/lib/content";

export type Member = {
  slug: string;
  name: string;
  position: string;
  bio: string | null;
  photo_url: string | null;
};

function fromFallback(m: LeadershipMember): Member {
  return { slug: m.slug, name: m.name, position: m.position, bio: m.bio ?? null, photo_url: null };
}

/**
 * Leadership members for the public site. Reads from Supabase once a
 * project is connected and the migrations/seed have run; until then (or if
 * the query fails), falls back to the content supplied for the initial
 * build so the site is never empty.
 */
export async function getPublishedLeadership(): Promise<Member[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("leadership")
      .select("slug, name, position, bio, photo_url")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) throw error ?? new Error("empty");
    return data;
  } catch {
    return fallbackLeadership.map(fromFallback);
  }
}

export async function getLeadershipBySlug(slug: string): Promise<Member | null> {
  const all = await getPublishedLeadership();
  return all.find((m) => m.slug === slug) ?? null;
}
