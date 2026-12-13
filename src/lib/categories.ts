export type Category = {
  slug: string;
  /** Short, recognisable name used in navigation, pills and badges. */
  name: string;
  /** Longer, keyword-rich title used for the <title> tag and search results. */
  seoTitle: string;
  /** ~140–160 characters, used for the meta description tag. */
  metaDescription: string;
  /** ~50–100 words, shown at the top of the category's public archive page. */
  description: string;
  /**
   * FIRM's two signature categories (Reparations and the Nigeria-Biafra
   * War) anchor the site's core identity; the rest establish its wider
   * international research and advocacy scope. Listed first and flagged
   * so they can be called out anywhere this list is used.
   */
  signature?: boolean;
};

/**
 * FIRM's News & Blog subject categories. Short names are used across the
 * site's navigation and cards; the longer, keyword-rich names live only in
 * the SEO title/description so search phrases are still covered without
 * cluttering the institutional-facing UI.
 */
export const categories: Category[] = [
  {
    slug: "reparations",
    name: "Reparations",
    seoTitle: "Reparations & Restorative Justice | FIRM",
    metaDescription:
      "Explore historical reparations, restorative justice, Indigenous rights, restitution and global efforts to address historical injustices.",
    description:
      "Explore research, analysis and perspectives on reparations and restorative justice, including compensation, restitution, historical accountability and the rights of communities affected by colonialism, slavery, war and other historical injustices.",
    signature: true,
  },
  {
    slug: "nigeria-biafra-war",
    name: "Nigeria-Biafra War",
    seoTitle: "Nigeria-Biafra War & National Atonement | FIRM",
    metaDescription:
      "Read FIRM's research and commentary on the Nigeria-Biafra War, its humanitarian toll, and the case for national atonement and reparative justice.",
    description:
      "This category brings together FIRM's research, commentary and advocacy on the 1967–1970 Nigeria-Biafra War — its causes, humanitarian cost and lasting impact on Igbo and other affected communities. Articles examine the historical record, the economics of the conflict, and the ongoing case for national atonement, including works such as Nigeria-Biafra War E.Con.O.My: Reparative Justice for Stolen Wealth and the Case for National Atonement.",
    signature: true,
  },
  {
    slug: "historical-justice",
    name: "Historical Justice",
    seoTitle: "Historical Truth & Documentation | FIRM",
    metaDescription:
      "Explore FIRM's research and documentation of the historical truth behind war, slavery, colonialism and other injustices facing Indigenous and Biafran communities.",
    description:
      "FIRM's Historical Justice category gathers research, archival evidence and firsthand testimony documenting the wars, enslavement, colonial rule and internal colonialism that have harmed Indigenous peoples and the Biafran community. These articles aim to establish an accurate historical record — the necessary foundation for any claim to reparative justice — covering primary sources, survivor accounts and scholarly analysis of events that are too often undocumented, disputed or deliberately obscured.",
  },
  {
    slug: "colonialism",
    name: "Colonialism",
    seoTitle: "Colonialism, Neocolonialism & Internal Colonialism | FIRM",
    metaDescription:
      "Explore FIRM's analysis of colonialism, neocolonialism and internal colonialism, and their lasting economic and political impact on Indigenous peoples.",
    description:
      "FIRM's Colonialism category examines how colonial rule, its neocolonial successors and internal colonialism within independent states have extracted wealth, suppressed self-determination and entrenched inequality among Indigenous peoples. Articles trace these patterns from the colonial era to the present, connecting historical extraction to the ongoing case for reparative and restorative justice.",
  },
  {
    slug: "human-rights-indigenous-rights",
    name: "Human Rights & Indigenous Rights",
    seoTitle: "Law, Human Rights & Indigenous Justice | FIRM",
    metaDescription:
      "Explore FIRM's coverage of international law, human rights and Indigenous justice, including legal frameworks for reparations and self-determination.",
    description:
      "This category covers the legal and human-rights dimensions of FIRM's work — international law, human rights instruments and the evolving framework for Indigenous justice. Articles examine legal precedent, treaty obligations and emerging doctrine relevant to reparations claims, alongside the rights of Indigenous peoples to self-determination, due process and redress for historical and ongoing harm.",
  },
  {
    slug: "economic-justice",
    name: "Economic Justice",
    seoTitle: "Economic Justice, Stolen Wealth & Resource Restitution | FIRM",
    metaDescription:
      "Read FIRM's analysis of stolen wealth, resource extraction and the economic case for reparations and restitution to affected communities.",
    description:
      "FIRM's Economic Justice category addresses the financial dimensions of historical injustice — stolen wealth, extracted resources and the economic mechanisms of colonialism, war and internal colonialism. Articles quantify losses where possible, trace resource flows, and build the economic case for restitution and reparative compensation to the communities and peoples who bore the cost.",
  },
  {
    slug: "indigenous-rights",
    name: "Indigenous Rights",
    seoTitle: "Indigenous Identity, Culture & Self-Determination | FIRM",
    metaDescription:
      "Explore FIRM's coverage of Indigenous identity, culture and self-determination, and their place in the pursuit of reparative justice.",
    description:
      "This category explores Indigenous identity, culture and the right to self-determination as both a subject of historical harm and a foundation for reparative justice. Articles examine cultural preservation, identity and belonging, and the political and legal pathways by which Indigenous peoples and communities pursue self-governance and redress.",
  },
  {
    slug: "policy-research",
    name: "Policy & Research",
    seoTitle: "Policy, Research & Public Advocacy | FIRM",
    metaDescription:
      "Read FIRM's policy research, educational resources and public advocacy work on reparations, historical justice and Indigenous rights.",
    description:
      "FIRM's Policy & Research category gathers policy analysis, scholarly research, educational resources and public-advocacy work in support of reparative justice. Articles here translate historical and legal findings into concrete proposals, outreach materials and educational content aimed at policymakers, researchers, educators and the wider public.",
  },
];

export function getCategoryBySlug(slug: string | null | undefined): Category | undefined {
  if (!slug) return undefined;
  return categories.find((c) => c.slug === slug);
}
