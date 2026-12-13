import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { org, corporateInfo } from "@/lib/content";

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

export default function AboutPage() {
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
            <div>
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
                Mission
              </h2>
              <p className="mt-3 text-ink/50 text-sm italic">
                To be added by the administrator.
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
                Vision
              </h2>
              <p className="mt-3 text-ink/50 text-sm italic">
                To be added by the administrator.
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-burgundy">
                Objectives
              </h2>
              <p className="mt-3 text-ink/50 text-sm italic">
                To be added by the administrator.
              </p>
            </div>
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
