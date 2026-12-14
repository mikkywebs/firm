import Link from "next/link";
import { Pencil } from "lucide-react";

/**
 * A small "Edit" link to an item's admin form, shown on the public site
 * only to a signed-in admin (callers check isAdminAuthenticated() before
 * rendering this). Lets the admin jump straight from the live page to
 * editing it, instead of navigating to /admin separately.
 */
export default function EditLink({
  href,
  label = "Edit",
  className = "",
}: {
  href: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 rounded-full border border-gold/60 bg-white px-2.5 py-1 text-xs font-semibold text-burgundy shadow-sm transition hover:bg-gold/10 ${className}`}
    >
      <Pencil className="h-3 w-3" />
      {label}
    </Link>
  );
}
