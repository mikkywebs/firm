export type EditorialFeature = {
  slug: string;
  name: string;
  /** One-line purpose, shown as admin help text when picking a feature. */
  purpose: string;
};

/**
 * FIRM's recurring editorial features — a second, independent tag from
 * Category. Category is the subject (Reparations, Colonialism, ...); a
 * Feature is the recurring "column" or format a post belongs to, so
 * readers come to recognise it across subjects (e.g. a "Policy Brief" on
 * Reparations and a "Policy Brief" on Colonialism both carry this label).
 */
export const editorialFeatures: EditorialFeature[] = [
  {
    slug: "firm-analysis",
    name: "FIRM Analysis",
    purpose: "In-depth examination of an important issue.",
  },
  {
    slug: "historical-record",
    name: "Historical Record",
    purpose: "Documenting historical events and evidence.",
  },
  {
    slug: "reparations-explained",
    name: "Reparations Explained",
    purpose: "Simplifying a complex reparations concept.",
  },
  {
    slug: "legal-perspectives",
    name: "Legal Perspectives",
    purpose: "Legal analysis and human rights commentary.",
  },
  {
    slug: "policy-brief",
    name: "Policy Brief",
    purpose: "Recommendations for governments and institutions.",
  },
  {
    slug: "firm-perspectives",
    name: "FIRM Perspectives",
    purpose: "Contributions from scholars and invited experts.",
  },
  {
    slug: "book-review",
    name: "Book Review",
    purpose: "Reviews of relevant academic publications.",
  },
  {
    slug: "indigenous-voices",
    name: "Indigenous Voices",
    purpose: "Experiences and perspectives of affected communities.",
  },
];

export function getFeatureBySlug(slug: string | null | undefined): EditorialFeature | undefined {
  if (!slug) return undefined;
  return editorialFeatures.find((f) => f.slug === slug);
}
