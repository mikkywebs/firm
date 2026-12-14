import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { org, featuredBook, pressLinks } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import EditLink from "@/components/admin/EditLink";

export const metadata: Metadata = {
  title: `Research & Publications — ${org.shortName}`,
};

type Publication = {
  id: string;
  title: string;
  author: string | null;
  year: string | null;
  url: string | null;
  summary: string | null;
};

async function getPublications(): Promise<Publication[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("publications")
      .select("id, title, author, year, url, summary")
      .eq("published", true)
      .order("year", { ascending: false });
    return data ?? [];
  } catch {
    // Supabase not configured yet.
    return [];
  }
}

export default async function ResearchPage() {
  const publications = await getPublications();
  const isAdmin = await isAdminAuthenticated();

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">Research & Publications</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <Reveal className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
          Featured Book
        </h2>
        <div className="mt-5 rounded-sm border border-gold/30 bg-ivory-deep p-8">
          <p className="font-display text-2xl leading-snug text-ink">
            {featuredBook.title}
          </p>
          <p className="mt-2 text-sm text-ink/70">
            {featuredBook.author}, {featuredBook.year}
          </p>
        </div>

        {pressLinks.length > 0 && (
          <div className="mt-6">
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
              Press Coverage
            </h3>
            <ul className="mt-3 space-y-1">
              {pressLinks.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-burgundy underline underline-offset-4 hover:text-plum"
                  >
                    {p.outlet} coverage →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>

      <section className="bg-ivory-deep">
        <Reveal className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-2xl text-ink">Additional Publications</h2>
          <div className="gold-rule mt-4" />
          {publications.length === 0 ? (
            <p className="mt-6 text-sm text-ink/60">
              Further academic research, books and publications associated
              with FIRM and its members will be listed here as the
              administrator adds them.
            </p>
          ) : (
            <ul className="mt-8 space-y-6">
              {publications.map((p) => (
                <li key={p.id} className="border-b border-gold/20 pb-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-lg text-ink">{p.title}</p>
                    {isAdmin && <EditLink href={`/admin/publications/${p.id}`} />}
                  </div>
                  <p className="text-sm text-burgundy">
                    {[p.author, p.year].filter(Boolean).join(", ")}
                  </p>
                  {p.summary && (
                    <p className="mt-2 text-sm text-ink/70">{p.summary}</p>
                  )}
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-burgundy underline underline-offset-4 hover:text-plum"
                    >
                      View publication →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </section>
    </>
  );
}
