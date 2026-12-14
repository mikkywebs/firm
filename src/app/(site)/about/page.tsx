import type { Metadata } from "next";
import { Target, Eye, ListChecks } from "lucide-react";
import Reveal from "@/components/Reveal";
import { org, corporateInfo } from "@/lib/content";
import { getAboutContent } from "@/lib/about-content";
import { isAdminAuthenticated } from "@/lib/supabase/is-admin";
import EditLink from "@/components/admin/EditLink";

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

type Accent = {
  cardBorder: string;
  iconBg: string;
  iconText: string;
  heading: string;
  dotBg: string;
};

const missionAccent: Accent = {
  cardBorder: "border-burgundy",
  iconBg: "bg-burgundy/10",
  iconText: "text-burgundy",
  heading: "text-burgundy",
  dotBg: "bg-burgundy",
};

const visionAccent: Accent = {
  cardBorder: "border-plum",
  iconBg: "bg-plum/10",
  iconText: "text-plum",
  heading: "text-plum",
  dotBg: "bg-plum",
};

const objectiveAccents: { cardBorder: string; iconBg: string; iconText: string }[] = [
  { cardBorder: "border-burgundy", iconBg: "bg-burgundy/10", iconText: "text-burgundy" },
  { cardBorder: "border-plum", iconBg: "bg-plum/10", iconText: "text-plum" },
  { cardBorder: "border-gold", iconBg: "bg-gold/15", iconText: "text-gold" },
  { cardBorder: "border-burgundy-deep", iconBg: "bg-burgundy-deep/10", iconText: "text-burgundy-deep" },
];

function PillarCard({
  icon,
  heading,
  accent,
  text,
}: {
  icon: React.ReactNode;
  heading: string;
  accent: Accent;
  text: string;
}) {
  const items = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className={`rounded-sm border-t-4 bg-ivory p-8 shadow-sm shadow-ink/5 ${accent.cardBorder}`}>
      <div className={`flex h-12 w-12 items-center justify-center rounded-full ${accent.iconBg} ${accent.iconText}`}>
        {icon}
      </div>
      <h2 className={`font-display mt-5 text-xl font-bold ${accent.heading}`}>
        {heading}
      </h2>
      {items.length === 0 ? (
        <p className="mt-4 text-sm italic text-ink/50">
          To be added by the administrator.
        </p>
      ) : items.length > 1 ? (
        <ul className="mt-4 space-y-2 text-base font-medium leading-relaxed text-ink/85">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2.5">
              <span className={`mt-2 h-1.5 w-1.5 flex-none rounded-full ${accent.dotBg}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="prose-firm mt-4 text-base font-medium leading-relaxed text-ink/85">
          {items[0]}
        </p>
      )}
    </div>
  );
}

function ObjectivesPanel({ text }: { text: string }) {
  const items = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="rounded-sm border-t-4 border-gold bg-ivory p-8 shadow-sm shadow-ink/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
        <ListChecks className="h-6 w-6" strokeWidth={2.25} />
      </div>
      <h2 className="font-display mt-5 text-xl font-bold text-ink">Objectives</h2>
      {items.length === 0 ? (
        <p className="mt-4 text-sm italic text-ink/50">
          To be added by the administrator.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {items.map((item, i) => {
            const accent = objectiveAccents[i % objectiveAccents.length];
            return (
              <li
                key={i}
                className={`flex gap-3 rounded-sm border-l-4 p-4 ${accent.cardBorder} ${accent.iconBg}`}
              >
                <span className={`font-display flex-none text-lg font-bold ${accent.iconText}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold leading-snug text-ink">
                  {item}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default async function AboutPage() {
  const { intro, mission, vision, objectives } = await getAboutContent();
  const isAdmin = await isAdminAuthenticated();

  return (
    <>
      <section className="relative bg-plum-deep py-16 text-center text-ivory">
        {isAdmin && (
          <EditLink href="/admin/about" className="absolute right-4 top-4" />
        )}
        <h1 className="font-display text-3xl sm:text-4xl">About FIRM</h1>
        <div className="gold-rule mx-auto mt-4 w-40" />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Reveal>
          <p className="prose-firm font-display text-center text-xl text-ink">{intro}</p>
        </Reveal>
      </section>

      <section className="bg-ivory-deep">
        <Reveal className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2">
            <PillarCard
              icon={<Target className="h-6 w-6" strokeWidth={2.25} />}
              heading="Mission"
              accent={missionAccent}
              text={mission}
            />
            <PillarCard
              icon={<Eye className="h-6 w-6" strokeWidth={2.25} />}
              heading="Vision"
              accent={visionAccent}
              text={vision}
            />
          </div>
          <div className="mt-8">
            <ObjectivesPanel text={objectives} />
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
