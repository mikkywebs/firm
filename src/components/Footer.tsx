import Link from "next/link";
import Logo from "./Logo";
import { org, corporateInfo, type NavItem } from "@/lib/content";

export default function Footer({ nav }: { nav: NavItem[] }) {
  const hasNews = nav.some((item) => item.href === "/news");

  return (
    <footer className="border-t border-gold/30 bg-plum-deep text-ivory-deep">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Logo markOnly className="h-10 w-10" />
              <span className="font-display text-lg text-gold-light">{org.shortName}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory-deep/80">
              {org.fullName}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-gold-light/80">
              {org.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-gold-light">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.filter((item) => item.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold-light">
                    {item.label}
                  </Link>
                </li>
              ))}
              {hasNews && (
                <li>
                  <a href="/feed.xml" className="hover:text-gold-light">
                    RSS Feed
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.2em] text-gold-light">
              Institutional Record
            </h3>
            <ul className="mt-4 space-y-1 text-sm text-ivory-deep/80">
              <li>Incorporated {corporateInfo.incorporated}</li>
              <li>{corporateInfo.jurisdiction}</li>
              <li>Entity ID {corporateInfo.entityId}</li>
              <li>{corporateInfo.status}</li>
            </ul>
          </div>
        </div>

        <div className="gold-rule my-8" />

        <p className="text-center text-xs text-ivory-deep/60">
          © {new Date().getFullYear()} {org.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
