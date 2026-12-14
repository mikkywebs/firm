// Static institutional content supplied directly by FIRM.
// IMPORTANT: do not invent biographies, titles, or facts here.
// Anything not explicitly supplied is left out (or marked "coming soon")
// until the admin provides it through the dashboard.

export const org = {
  shortName: "FIRM",
  fullName: "Fair Indigenous Reparations Mandate",
  tagline: "Justice. Historical Truth. Reparative Action.",
  homeHeadline:
    "Advancing Justice. Restoring Historical Truth. Championing Reparative Action.",
  description:
    "FIRM: Fair Indigenous Reparations Mandate was founded to research, document and advocate for reparative justice for Indigenous peoples who have been socially harmed by war, slavery, colonialism, neocolonialism and internal colonialism.",
};

// Mission / Vision / Objectives shown on the About page. Drafted from the
// founding purpose, officers' record and published work Michael supplied —
// wording only, no added facts. The admin dashboard (/admin/about) can
// override this at any time, and a saved admin edit always takes
// precedence over these defaults.
export const aboutContent = {
  intro:
    "FIRM, the Fair Indigenous Reparations Mandate, was founded to research, document and advocate for reparative justice on behalf of Indigenous peoples harmed by war, slavery, colonialism, neocolonialism and internal colonialism. Our work begins with an honest historical record: gathering evidence, testimony and scholarship that establishes what happened, to whom, and at what cost. From that record, we build the case for reparative action: not acknowledgment alone, but the restoration of what was taken from affected communities, and genuine accountability from the institutions responsible. We pursue this through research, publication and public advocacy, working toward a future in which this history is fully documented, publicly acknowledged, and meaningfully repaired.",
  mission:
    "FIRM: Fair Indigenous Reparations Mandate exists to research, document, and advocate for reparative justice on behalf of Indigenous peoples harmed by war, slavery, colonialism, neocolonialism, and internal colonialism.",
  vision:
    "A future in which this history is fully documented and publicly acknowledged, and in which reparative action — not recognition alone — restores what was taken from the communities who were harmed.",
  objectives: [
    "Research and document the historical and ongoing harms of war, slavery, colonialism, neocolonialism, and internal colonialism against Indigenous peoples.",
    "Advocate for reparative justice and public reckoning on behalf of affected communities.",
    "Publish and promote scholarship that advances this record, including works such as Nigeria-Biafra War E.Con.O.My: Reparative Justice for Stolen Wealth and the Case for National Atonement.",
    "Raise public awareness of these issues through media, publications, and public engagement.",
  ].join("\n"),
};

export const corporateInfo = {
  incorporated: "March 11, 2024",
  jurisdiction: "Virginia, USA",
  entityId: "11668519",
  entityType: "Nonstock corporation",
  status: "Active and in Good Standing",
  registeredAddress: "245 Chelsea Loop, Christiansburg, Virginia 24073",
  registeredAgent: "Onwubiko Agozino",
};

export type LeadershipMember = {
  slug: string;
  name: string;
  position: string;
  bio?: string;
};

export const leadership: LeadershipMember[] = [
  {
    slug: "onwubiko-agozino",
    name: "Dr. Onwubiko (Biko) Agozino",
    position: "President",
    bio: "Dr. Onwubiko (Biko) Agozino is the President of FIRM and a Professor of Sociology and Africana Studies at Virginia Tech. He is the author/editor of eight books, including Community Policing in Nigeria (2021, winner of the Don Ohadike Book Prize 2024/2025), Routledge Handbook on Africana Criminologies (2020), Counter-Colonial Criminology (2003), and Black Women and the Criminal Justice System (1997, Routledge Revivals 2018). He was Founding Editor-in-Chief of the African Journal of Criminology and Justice Studies (2005-2022) and Founding Series Editor of the Ashgate Interdisciplinary Research Series in Ethnic, Gender and Class Relations (1997-2016). He is also Director-Producer of the award-winning documentaries \"Shouters and the Control Freak Empire\" (Best International Short Documentary, Columbia Gorge 2011) and \"IE: Inclusive Excellence\" (PBS). His honors include the Lifetime Achievement Award from the Division of Critical Criminology & Social Justice of the American Society of Criminology (2024), a Fulbright-Hays Group Study Abroad award to Tanzania (2024), the Amistad Award from CCSU (2020), the Excellence in Outreach and International Initiatives award from CLAHS, Virginia Tech (2021), and the title of Professor Extraordinarius at UNISA (2021-2024).",
  },
  {
    slug: "oko-elechi",
    name: "Oko Elechi",
    position: "Internal Auditor",
  },
  {
    slug: "patrick-ibe",
    name: "Dr. Patrick Ibe",
    position: "Assistant Treasurer / Board Member",
    bio: "Dr. Patrick Ibe is a professor and chair of a Department of Criminal Justice. He holds a bachelor's and a master's degree in criminal justice and a PhD in Political Science from Clark Atlanta University, Atlanta, Georgia. Dr. Ibe is co-founder and presently vice-president of the International Development Resource Organization, and also vice president of Albany Second Chance, a program dealing with the reintegration of ex-offenders into society. He has published papers in peer-reviewed journals and presented at the American Society of Criminology (ASC) and the Academy of Criminal Justice Sciences (ACJS). He currently serves as President of the African Criminology and Justice Association, and is a member of several professional bodies including the ASC, ACJS, and African Criminology and Justice Studies. His research areas include, but are not limited to, terrorism and re-entry. He co-authored the book Community Policing in Nigeria: Rationale, Principles, and Practice, and is a board member of FIRM.",
  },
  {
    slug: "charles-onochie-ochie",
    name: "Dr. Charles Onochie Ochie, Sr. (Ogbuevi)",
    position: "Assistant Secretary / Board Member",
    bio: "Dr. Charles Onochie Ochie, Sr. (Ogbuevi), is a Professor of Criminal Justice and Dean of the Graduate School at Albany State University, where he also directs activities for a multimillion-dollar U.S. Department of Education HBCU grant. He previously served 18 years as Department Chair and Executive Director of Graduate Studies, contributing significantly to the development of ASU's Forensic Science program and online graduate education. He holds a B.S. in Criminal Justice, an M.S. in Sociology, and a PhD in Sociology-Criminology. He is Founder of the Professor Charles Ochie Educational Foundation, Inc., and President and CEO of the International Development Resource Organization, Inc. He is also a Visiting Professor at Nnamdi Azikiwe University in Nigeria. His interests include criminal justice, forensic science, higher education, international development, and community empowerment.",
  },
  {
    slug: "chiedu-onyiloha",
    name: "Fr. Chiedu A. Onyiloha, PhD",
    position: "Public Relations and Liaison Officer",
    bio: "Fr. Chiedu A. Onyiloha, PhD, is an Associate Professor of Religious Ethics and Contemporary Issues at the University of Port Harcourt, Nigeria. He holds a B.A. in Philosophy, a B.A. in Theology, an M.A. in Religious Studies, a PhD in Religious Ethics, and a Diploma in Library Studies. He is Founding Convener and President of the Nigerian Society of Religious Ethicists (NISRE), Founder and President of the Christian Legacy Initiative (CLI), and President of the Former Amichi Parish Vocation Association (FAPVA). He is also a Fellow of the Institute of Policy Management Development (IPMD), a Visiting Scholar to KU Leuven, Belgium, a Life Member of the Knights of Columbus (KofC), Orillia, Canada, and a Knight of Grace OSJ, Malta. In 2021, one of his works was listed in the anthology \"Bibliography on Corruption and Anticorruption\" by Harvard Law School, Cambridge, Massachusetts. His research interests include ethical themes in development and praxis, civics and biodiversity, the culture of life and the culture of death, information and communication technology, and postmodernity and social interactions.",
  },
  {
    slug: "hilda-uzokwe",
    name: "Sr. Mary Hilda Uzokwe",
    position: "Treasurer",
    bio: "Sister Hilda has an academic background in Philosophy, Law, Criminal Justice and Criminology. She is a socio-legal scholar and an Adjunct Professor at Texas Southern University. Sister accepted to serve as a Board Member of FIRM because of her passion for the cause of justice, and continues to fight for justice, fairness and truth.",
  },
  {
    slug: "ifeanyi-ezeanya",
    name: "Ifeanyi Ezeanya",
    position: "Board Member",
  },
  {
    slug: "nkiru-nzegwu",
    name: "Nkiru Nzegwu",
    position: "Board Member",
  },
  {
    slug: "gloria-chuku",
    name: "Gloria Chuku",
    position: "Board Member",
  },
  {
    slug: "chidi-odinkalu",
    name: "Chidi Odinkalu",
    position: "Legal Adviser to the Board",
  },
];

export const featuredBook = {
  title:
    "Nigeria-Biafra War E.Con.O.My: Reparative Justice for Stolen Wealth and the Case for National Atonement",
  author: "Onwubiko Agozino",
  year: "2026",
};

export const pressLinks = [
  {
    outlet: "AP News",
    url: "https://apnews.com/press-release/press-release71a77151f8a501c49e5281a",
  },
];

export type NavItem = { href: string; label: string };

// The full navigation. "Blog", "Events" and "Gallery" are dropped by
// getNav() (see nav.ts) when there's nothing published yet, so empty
// sections don't show up in the menu until the admin adds content.
export const allNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About FIRM" },
  { href: "/leadership", label: "Leadership" },
  { href: "/blog", label: "Blog" },
  { href: "/research", label: "Research & Publications" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
