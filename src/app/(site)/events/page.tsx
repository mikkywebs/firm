import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { org } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import EditLink from "@/components/admin/EditLink";

export const metadata: Metadata = {
  title: `Events — ${org.shortName}`,
};

type EventRow = {
  id: string;
  title: string;
  description: string | null;
  location: string | null;
  starts_at: string;
};

async function getEvents(): Promise<EventRow[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("events")
      .select("id, title, description, location, starts_at")
      .eq("published", true)
      .order("starts_at", { ascending: true });
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function EventsPage() {
  const events = await getEvents();
  const isAdmin = await isAdminAuthenticated();
  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.starts_at) >= now);
  const past = events.filter((e) => new Date(e.starts_at) < now);

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">Events</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
        <p className="mt-4 text-sm text-ivory-deep/80">
          Conferences, seminars, meetings and lectures
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <Reveal>
        <h2 className="font-display text-2xl text-ink">Upcoming</h2>
        <div className="gold-rule mt-4" />
        {upcoming.length === 0 ? (
          <p className="mt-6 text-sm text-ink/60">
            No events are scheduled yet. Check back soon.
          </p>
        ) : (
          <ul className="mt-8 space-y-6">
            {upcoming.map((e) => (
              <li key={e.id} className="border-b border-gold/20 pb-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm text-burgundy">
                    {new Date(e.starts_at).toLocaleDateString(undefined, {
                      dateStyle: "long",
                    })}
                  </p>
                  {isAdmin && <EditLink href={`/admin/events/${e.id}`} />}
                </div>
                <p className="font-display mt-1 text-xl text-ink">{e.title}</p>
                {e.location && <p className="text-sm text-ink/60">{e.location}</p>}
                {e.description && (
                  <p className="mt-2 text-sm text-ink/70">{e.description}</p>
                )}
              </li>
            ))}
          </ul>
        )}

        {past.length > 0 && (
          <>
            <h2 className="font-display mt-16 text-2xl text-ink">Past Events</h2>
            <div className="gold-rule mt-4" />
            <ul className="mt-8 space-y-6">
              {past.map((e) => (
                <li key={e.id} className="border-b border-gold/20 pb-6 opacity-70">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm text-burgundy">
                      {new Date(e.starts_at).toLocaleDateString(undefined, {
                        dateStyle: "long",
                      })}
                    </p>
                    {isAdmin && <EditLink href={`/admin/events/${e.id}`} />}
                  </div>
                  <p className="font-display mt-1 text-xl text-ink">{e.title}</p>
                  {e.location && <p className="text-sm text-ink/60">{e.location}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
        </Reveal>
      </section>
    </>
  );
}
