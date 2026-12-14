import { createClient } from "@/lib/supabase/server";
import { leadership as fallbackLeadership, type LeadershipMember } from "@/lib/content";

export type Member = {
  id: string | null;
  slug: string;
  name: string;
  position: string;
  bio: string | null;
  photo_url: string | null;
};

function fromFallback(m: LeadershipMember): Member {
  return {
    id: null,
    slug: m.slug,
    name: m.name,
    position: m.position,
    bio: m.bio ?? null,
    photo_url: null,
  };
}

async function fetchLeadership(): Promise<Member[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("leadership")
      .select("id, slug, name, position, bio, photo_url")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error || !data || data.length === 0) throw error ?? new Error("empty");
    return data;
  } catch {
    return fallbackLeadership.map(fromFallback);
  }
}

/**
 * Leadership members for the public site. Reads from Supabase once a
 * project is connected and the migrations/seed have run; until then (or if
 * the query fails), falls back to the content supplied for the initial
 * build so the site is never empty.
 *
 * A member with no uploaded photograph is left out of this list entirely —
 * no initials placeholder shown publicly — until the admin adds one
 * through /admin/leadership. Same "hidden until ready" pattern used for
 * News/Events/Gallery elsewhere on the site.
 */
export async function getPublishedLeadership(): Promise<Member[]> {
  const members = await fetchLeadership();
  return members.filter((m) => !!m.photo_url);
}

export async function getLeadershipBySlug(slug: string): Promise<Member | null> {
  const all = await getPublishedLeadership();
  return all.find((m) => m.slug === slug) ?? null;
}
