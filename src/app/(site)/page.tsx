import Link from "next/link";
import Image from "next/image";
import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import QuoteSlideshow from "@/components/QuoteSlideshow";
import ArticleCard from "@/components/article/ArticleCard";
import { org, featuredBook } from "@/lib/content";
import { getPublishedLeadership } from "@/lib/leadership-data";
import { getPublishedArticles } from "@/lib/news-data";
import { getSectionVisibility } from "@/lib/section-visibility";

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(-2)
    .map((w) => w[0])
    .join("");
}

export default async function Home() {
  const members = await getPublishedLeadership();
  const president = members.find((m) => m.slug === "onwubiko-agozino") ?? members[0];
  const { hasNews, hasEvents, hasGallery } = await getSectionVisibility();
  const recentArticles = hasNews ? (await getPublishedArticles()).slice(0, 3) : [];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-plum-deep text-ivory">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
          <Logo markOnly className="absolute -right-20 -top-20 h-[32rem] w-[32rem]" dark />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <Logo markOnly className="mx-auto h-20 w-20 animate-fade-up" />
          <h1 className="font-display animate-fade-up mt-8 text-balance text-3xl font-semibold leading-tight text-ivory sm:text-5xl">
            {org.homeHeadline}
          </h1>
          <div className="gold-rule animate-fade-up mx-auto mt-8 w-40" />
          <p
            className="animate-fade-up mx-auto mt-6 max-w-2xl text-sm uppercase tracking-[0.25em] text-gold-light"
            style={{ animationDelay: "0.1s" }}
          >
            {org.tagline}
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/about"
              className="rounded-sm bg-gold px-6 py-3 text-sm font-medium tracking-wide text-plum-deep transition hover:bg-gold-light"
            >
              About FIRM
            </Link>
            <Link
              href="/research"
              className="rounded-sm border border-gold px-6 py-3 text-sm font-medium tracking-wide text-gold-light transition hover:bg-plum"
            >
              Research & Publications
            </Link>
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-sm uppercase tracking-[0.25em] text-burgundy">
            In Our Words
          </h2>
        </Reveal>
        <div className="mt-8">
          <QuoteSlideshow />
        </div>
      </section>

      {/* President's introduction */}
      {president && (
        <section className="bg-ivory-deep">
          <Reveal className="mx-auto grid max-w-5xl gap-10 px-4 py-20 sm:grid-cols-3 sm:px-6 sm:items-center">
            <div className="sm:col-span-1">
              <div className="aspect-square w-full max-w-[220px] overflow-hidden rounded-full border-2 border-gold/60 bg-plum/10 mx-auto flex items-center justify-center">
                {president.photo_url ? (
                  <Image
                    src={president.photo_url}
                    alt={president.name}
                    width={220}
                    height={220}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-display text-5xl text-plum/30">
                    {initials(president.name)}
                  </span>
                )}
              </div>
              {!president.photo_url && (
                <p className="mt-3 text-center text-xs text-ink/50">
                  Photograph to be added by the administrator
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <h2 className="font-display text-sm uppercase tracking-[0.25em] text-burgundy">
                A Word from the President
              </h2>
              <p className="font-display mt-4 text-2xl text-ink">{president.name}</p>
              <p className="mt-1 text-sm uppercase tracking-wide text-burgundy">
                {president.position}, FIRM
              </p>
              {president.bio && (
                <p className="prose-firm mt-5 text-ink/80">
                  {president.bio.slice(0, 260)}…
                </p>
              )}
              <Link
                href={`/leadership/${president.slug}`}
                className="mt-4 inline-block text-sm font-medium text-burgundy underline underline-offset-4 hover:text-plum"
              >
                Read full biography
              </Link>
            </div>
          </Reveal>
        </section>
      )}

      {/* Blog — three most recent posts, hidden until at least one is published */}
      {recentArticles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl text-ink">From the Blog</h2>
              <Link href="/blog" className="text-sm text-burgundy hover:text-plum">
                View all →
              </Link>
            </div>
            <div className="gold-rule mt-4" />
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {recentArticles.map((article, i) => (
              <Reveal key={article.id} delay={i * 0.08}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Leadership — hidden entirely until at least one member has a photo.
          Every photographed member appears (not just a handful), in a
          continuously auto-scrolling strip so all of them are seen without
          clicking through; hovering (or tab-focusing) pauses the scroll,
          and each photo links to that member's own profile page. The list
          is duplicated once to make the loop seamless — the duplicate is
          hidden from screen readers and keyboard focus so each member is
          only ever announced/tabbed to once. */}
      {members.length > 0 && (
        <section className="bg-yellow-50 overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
            <Reveal>
              <div className="flex items-end justify-between">
                <h2 className="font-display text-2xl text-ink">Leadership & Members</h2>
                <Link href="/leadership" className="text-sm text-burgundy hover:text-plum">
                  View all →
                </Link>
              </div>
              <div className="gold-rule mt-4" />
            </Reveal>
          </div>
          <div className="leadership-marquee mt-10 overflow-x-auto py-10">
            <div
              className="leadership-marquee-track flex w-max gap-8 px-4 sm:px-6"
              style={{ animationDuration: `${Math.max(members.length * 4, 24)}s` }}
            >
              {[false, true].map((duplicate) =>
                members.map((member) => (
                  <Link
                    key={duplicate ? `${member.slug}-dup` : member.slug}
                    href={`/leadership/${member.slug}`}
                    aria-hidden={duplicate || undefined}
                    tabIndex={duplicate ? -1 : undefined}
                    className="group block w-36 flex-shrink-0 text-center sm:w-44"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-sm border border-gold/30 bg-ivory-deep flex items-center justify-center transition group-hover:border-gold group-hover:shadow-md">
                      {member.photo_url ? (
                        <Image
                          src={member.photo_url}
                          alt={member.name}
                          width={300}
                          height={300}
                          className="h-full w-full object-cover transition group-hover:scale-105"
                        />
                      ) : (
                        <span className="font-display text-3xl text-plum/30">
                          {initials(member.name)}
                        </span>
                      )}
                    </div>
                    <p className="font-display mt-3 text-sm text-ink">{member.name}</p>
                    <p className="text-xs text-burgundy">{member.position}</p>
                  </Link>
                )),
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Book — the Blog now has its own dedicated section higher
          up the page, so this is just the book. */}
      <section className="bg-ivory-deep">
        <Reveal className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-md">
            <div className="rounded-sm border border-gold/30 bg-plum-deep p-8 text-ivory">
              <h3 className="font-display text-sm uppercase tracking-[0.2em] text-gold-light">
                Featured Book
              </h3>
              <p className="font-display mt-4 text-xl leading-snug">
                {featuredBook.title}
              </p>
              <p className="mt-2 text-sm text-ivory-deep/80">
                {featuredBook.author}, {featuredBook.year}
              </p>
              <Link
                href="/research"
                className="mt-5 inline-block text-sm font-medium text-gold-light underline underline-offset-4 hover:text-gold"
              >
                View research & publications
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Upcoming events — hidden until at least one is published */}
      {hasEvents && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl text-ink">Upcoming Events</h2>
              <Link href="/events" className="text-sm text-burgundy hover:text-plum">
                View all →
              </Link>
            </div>
            <div className="gold-rule mt-4" />
          </Reveal>
        </section>
      )}

      {/* Gallery highlights — hidden until at least one album is published */}
      {hasGallery && (
        <section className="bg-ivory-deep">
          <Reveal className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-2xl text-ink">Gallery</h2>
              <Link href="/gallery" className="text-sm text-burgundy hover:text-plum">
                View all →
              </Link>
            </div>
            <div className="gold-rule mt-4" />
          </Reveal>
        </section>
      )}

      {/* Contact */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-2xl text-ink">Get in Touch</h2>
          <div className="gold-rule mx-auto mt-4 w-40" />
          <p className="mt-6 text-ink/70">
            For institutional enquiries, research collaboration or media
            requests, reach out to FIRM.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-sm bg-burgundy px-6 py-3 text-sm font-medium tracking-wide text-ivory transition hover:bg-burgundy-deep"
          >
            Contact FIRM
          </Link>
        </Reveal>
      </section>
    </>
  );
}
