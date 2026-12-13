import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { describeError } from "@/lib/describe-error";

type EventRow = {
  id: string;
  title: string;
  location: string | null;
  starts_at: string;
  published: boolean;
};

async function getEvents(): Promise<{
  items: EventRow[];
  configured: boolean;
  errorMessage?: string;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("events")
      .select("id, title, location, starts_at, published")
      .order("starts_at", { ascending: true });
    if (error) throw error;
    return { items: data ?? [], configured: true };
  } catch (err) {
    return { items: [], configured: false, errorMessage: describeError(err) };
  }
}

export default async function AdminEventsPage() {
  const { items, configured, errorMessage } = await getEvents();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-ink">Events</h1>
        <Link
          href="/admin/events/new"
          className="rounded-sm bg-burgundy px-4 py-2 text-sm text-ivory hover:bg-burgundy-deep"
        >
          Add Event
        </Link>
      </div>

      {!configured && (
        <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          <p>Couldn&rsquo;t load events from Supabase.</p>
          {errorMessage && (
            <p className="mt-2 font-mono text-xs text-ink/50">Details: {errorMessage}</p>
          )}
        </div>
      )}

      {configured && items.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">No events yet. Add the first one above.</p>
      )}

      <div className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
        {items.map((e) => (
          <Link
            key={e.id}
            href={`/admin/events/${e.id}`}
            className="flex items-center justify-between py-3 hover:bg-white"
          >
            <div>
              <p className="text-sm text-ink">{e.title}</p>
              <p className="text-xs text-ink/50">
                {new Date(e.starts_at).toLocaleDateString(undefined, { dateStyle: "medium" })}
                {e.location ? ` · ${e.location}` : ""}
              </p>
            </div>
            <span className={`text-xs ${e.published ? "text-burgundy" : "text-ink/40"}`}>
              {e.published ? "Published" : "Draft"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
