import Link from "next/link";
import SignOutButton from "./SignOutButton";
import Logo from "@/components/Logo";

// Admin pages are always per-request (auth-gated, read live data) and must
// never be statically prerendered at build time.
export const dynamic = "force-dynamic";

const sections = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leadership", label: "Leadership" },
  { href: "/admin/news", label: "Blog" },
  { href: "/admin/publications", label: "Publications" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/faq", label: "FAQ" },
  { href: "/admin/contact-messages", label: "Contact Messages" },
  { href: "/admin/about", label: "Homepage & About" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-ivory-deep">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-gold/20 bg-plum-deep text-ivory sm:flex">
        <div className="flex items-center gap-2 px-5 py-5">
          <Logo markOnly className="h-8 w-8" />
          <span className="font-display text-sm tracking-wide text-gold-light">
            FIRM Admin
          </span>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="block rounded px-3 py-2 text-sm text-ivory-deep hover:bg-plum hover:text-gold-light"
            >
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="px-3 pb-5">
          <SignOutButton />
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-gold/20 bg-white px-5 py-3 sm:hidden">
          <span className="font-display text-sm text-ink">FIRM Admin</span>
          <SignOutButton />
        </header>
        <main className="p-6 sm:p-10">{children}</main>
      </div>
    </div>
  );
}
