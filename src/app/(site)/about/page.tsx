import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { org, corporateInfo } from "@/lib/content";
import { getAboutContent } from "@/lib/about-content";

export const metadata: Metadata = {
  title: `About — ${org.shortName}`,
  description: org.description,
};

const corporateRows: [string, string][] = [
  ["Incorporated", corporateInfo.incorporated],
  ["Jurisdiction", corporateInfo.jurisdiction],
  ["Entity ID", corporateInfo.entityId],
  ["Entity type", corporateInfo.entityType],
  ["Status", corporateInfo.status],
  ["Registered address", corporateInfo.registeredAddress],
  ["Registered agent", corporateInfo.registeredAgent],
];

function AboutBlock({ heading, text }: { heading: string; text: string }) {
  const items = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div>
      <h2 className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
        {heading}
      </h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm italic text-ink/50">
          To be added by the administrator.
        </p>
      ) : items.length > 1 ? (
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-ink/80">
          {items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="prose-firm mt-3 text-sm text-ink/80">{items[0]}</p>
      )}
    </div>
  );
}

export default async function AboutPage() {
  const { mission, vision, objectives } = await getAboutContent();

  return (
    <>
      <section className="bg-plum-deep py-16 text-center text-ivory">
        <h1 className="font-display text-3xl sm:text-4xl">About FIRM</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Reveal>
          <p className="prose-firm font-display text-xl text-ink">
            {org.description}
          </p>
        </Reveal>
      </section>

      <section className="bg-ivory-deep">
        <Reveal className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-3">
            <AboutBlock heading="Mission" text={mission} />
            <AboutBlock heading="Vision" text={vision} />
            <AboutBlock heading="Objectives" text={objectives} />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="font-display text-2xl text-ink">Institutional Information</h2>
          <div className="gold-rule mt-4" />
          <dl className="mt-8 divide-y divide-gold/20 border-y border-gold/20">
            {corporateRows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-sm text-burgundy">{label}</dt>
                <dd className="col-span-2 text-sm text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </>
  );
}
