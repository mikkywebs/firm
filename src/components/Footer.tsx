import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { org, corporateInfo, type NavItem } from "@/lib/content";

export default function Footer({ nav }: { nav: NavItem[] }) {
  const hasNews = nav.some((item) => item.href === "/blog");

  return (
    <footer className="border-t border-gold/30 bg-plum-deep text-ivory-deep">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex items-center gap-3">
          <Logo markOnly className="h-9 w-9 sm:h-10 sm:w-10" />
          <div>
            <p className="font-display text-base text-gold-light sm:text-lg">
              {org.shortName}
            </p>
            <p className="text-xs uppercase tracking-[0.15em] text-gold-light/80">
              {org.tagline}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
          {nav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-gold-light">
                {item.label}
              </Link>
            ))}
          {hasNews && (
            <a href="/feed.xml" className="hover:text-gold-light">
              RSS Feed
            </a>
          )}
        </div>

        <details className="group mt-6 border-t border-gold/20 pt-4 sm:mt-8">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light/80 [&::-webkit-details-marker]:hidden">
            Institutional Record
            <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-3 space-y-1 text-sm text-ivory-deep/80">
            <li>Incorporated {corporateInfo.incorporated}</li>
            <li>{corporateInfo.jurisdiction}</li>
            <li>Entity ID {corporateInfo.entityId}</li>
            <li>{corporateInfo.status}</li>
          </ul>
        </details>

        <p className="mt-6 text-center text-xs text-ivory-deep/60 sm:mt-8">
          © {new Date().getFullYear()} {org.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
