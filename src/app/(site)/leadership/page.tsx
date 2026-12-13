import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { org } from "@/lib/content";
import { getPublishedLeadership } from "@/lib/leadership-data";

export const metadata: Metadata = {
  title: `Leadership — ${org.shortName}`,
};

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(-2)
    .map((w) => w[0])
    .join("");
}

export default async function LeadershipPage() {
  const members = await getPublishedLeadership();

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">Leadership & Members</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
        <p className="mt-4 text-sm text-ivory-deep/80">
          FIRM&rsquo;s leadership and board members
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {members.length === 0 && (
          <p className="text-center text-sm text-ink/60">
            Member profiles will appear here as photographs are added.
          </p>
        )}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, i) => (
            <Reveal key={member.slug} delay={Math.min((i % 6) * 0.06, 0.3)}>
            <Link href={`/leadership/${member.slug}`} className="group block">
              <div className="aspect-square w-full overflow-hidden rounded-sm border border-gold/30 bg-ivory-deep flex items-center justify-center transition group-hover:border-gold">
                {member.photo_url ? (
                  <Image
                    src={member.photo_url}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-display text-3xl text-plum/30">
                    {initials(member.name)}
                  </span>
                )}
              </div>
              <p className="font-display mt-3 text-base text-ink">{member.name}</p>
              <p className="text-sm text-burgundy">{member.position}</p>
              {!member.bio && (
                <p className="mt-1 text-xs text-ink/40 italic">
                  Full profile coming soon
                </p>
              )}
            </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
