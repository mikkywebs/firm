import Link from "next/link";

const cards = [
  { href: "/admin/leadership", label: "Leadership", desc: "Manage board & member profiles, photos" },
  { href: "/admin/news", label: "Blog", desc: "Coming next phase" },
  { href: "/admin/publications", label: "Publications", desc: "Coming next phase" },
  { href: "/admin/events", label: "Events", desc: "Coming next phase" },
  { href: "/admin/gallery", label: "Gallery", desc: "Coming next phase" },
  { href: "/admin/faq", label: "FAQ", desc: "Add, edit and reorder frequently asked questions" },
  { href: "/admin/contact-messages", label: "Contact Messages", desc: "View enquiries submitted on the site" },
  { href: "/admin/about", label: "Homepage & About", desc: "Coming next phase" },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Dashboard</h1>
      <p className="mt-2 text-sm text-ink/60">
        Manage FIRM&rsquo;s public website content.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-sm border border-gold/30 bg-white p-5 transition hover:border-burgundy"
          >
            <p className="font-display text-lg text-ink">{c.label}</p>
            <p className="mt-1 text-xs text-ink/50">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
