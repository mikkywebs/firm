import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Member = {
  id: string;
  slug: string;
  name: string;
  position: string;
  photo_url: string | null;
  published: boolean;
};

// Supabase query errors (PostgrestError) are plain objects, not Error
// instances — message/details/hint/code, not .message alone — so a bare
// String(err) prints "[object Object]". Pull out whatever's useful instead.
function describeError(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object") {
    const e = err as Record<string, unknown>;
    const parts = [e.message, e.details, e.hint, e.code].filter(
      (v): v is string => typeof v === "string" && v.length > 0,
    );
    if (parts.length > 0) return parts.join(" — ");
    try {
      return JSON.stringify(err);
    } catch {
      return "Unknown error (not serializable)";
    }
  }
  return String(err);
}

async function getMembers(): Promise<{
  members: Member[];
  configured: boolean;
  errorMessage?: string;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("leadership")
      .select("id, slug, name, position, photo_url, published")
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return { members: data ?? [], configured: true };
  } catch (err) {
    return {
      members: [],
      configured: false,
      errorMessage: describeError(err),
    };
  }
}

export default async function AdminLeadershipPage() {
  const { members, configured, errorMessage } = await getMembers();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-ink">Leadership</h1>
        <Link
          href="/admin/leadership/new"
          className="rounded-sm bg-burgundy px-4 py-2 text-sm text-ivory hover:bg-burgundy-deep"
        >
          Add Member
        </Link>
      </div>

      {!configured && (
        <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-ink/70">
          <p>
            Supabase isn&rsquo;t connected yet, so this list is empty. Once the
            project is created and the migrations are applied, members managed
            here will replace the placeholder leadership page on the public
            site.
          </p>
          {errorMessage && (
            <p className="mt-2 font-mono text-xs text-ink/50">
              Details: {errorMessage}
            </p>
          )}
        </div>
      )}

      {configured && members.length === 0 && (
        <p className="mt-6 text-sm text-ink/60">
          No members yet. Add the first one above.
        </p>
      )}

      <div className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
        {members.map((m) => (
          <Link
            key={m.id}
            href={`/admin/leadership/${m.id}`}
            className="flex items-center justify-between py-3 hover:bg-white"
          >
            <div>
              <p className="text-sm text-ink">{m.name}</p>
              <p className="text-xs text-ink/50">{m.position}</p>
            </div>
            <span
              className={`text-xs ${m.published ? "text-burgundy" : "text-ink/40"}`}
            >
              {m.published ? "Published" : "Draft"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
