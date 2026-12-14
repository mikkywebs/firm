import { allNav, type NavItem } from "@/lib/content";
import { getSectionVisibility } from "@/lib/section-visibility";

/**
 * The nav items to actually show: drops "Blog", "Events", "Gallery"
 * and "FAQ" until the admin has published at least one item in each,
 * so the public site never points at an empty page.
 */
export async function getNav(): Promise<NavItem[]> {
  const visibility = await getSectionVisibility();

  return allNav.filter((item) => {
    if (item.href === "/blog") return visibility.hasNews;
    if (item.href === "/events") return visibility.hasEvents;
    if (item.href === "/gallery") return visibility.hasGallery;
    if (item.href === "/faq") return visibility.hasFaq;
    return true;
  });
}
