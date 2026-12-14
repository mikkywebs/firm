import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { org } from "@/lib/content";
import { getLeadershipBySlug } from "@/lib/leadership-data";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import EditLink from "@/components/admin/EditLink";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = await getLeadershipBySlug(slug);
  if (!member) return {};
  return { title: `${member.name} — ${org.shortName}` };
}

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(-2)
    .map((w) => w[0])
    .join("");
}

export default async function LeadershipProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await getLeadershipBySlug(slug);
  if (!member) notFound();
  const isAdmin = await isAdminAuthenticated();

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/leadership" className="text-sm text-burgundy hover:text-plum">
          ← Back to Leadership
        </Link>
        {isAdmin && member.id && <EditLink href={`/admin/leadership/${member.id}`} />}
      </div>

      <Reveal className="mt-8 flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left sm:gap-8">
        <div className="aspect-square w-40 shrink-0 overflow-hidden rounded-full border-2 border-gold/60 bg-ivory-deep flex items-center justify-center">
          {member.photo_url ? (
            <Image
              src={member.photo_url}
              alt={member.name}
              width={160}
              height={160}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="font-display text-4xl text-plum/30">
              {initials(member.name)}
            </span>
          )}
        </div>
        <div className="mt-6 sm:mt-0">
          <h1 className="font-display text-3xl text-ink">{member.name}</h1>
          <p className="mt-1 text-sm uppercase tracking-wide text-burgundy">
            {member.position}
          </p>
        </div>
      </Reveal>

      <div className="gold-rule mt-10" />

      <Reveal className="mt-8">
        {member.bio ? (
          <p className="prose-firm text-ink/80">{member.bio}</p>
        ) : (
          <p className="italic text-ink/50">
            Full biography to be added by the administrator.
          </p>
        )}
      </Reveal>
    </section>
  );
}
