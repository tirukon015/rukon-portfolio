import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/layout/site-chrome";
import { isValidLocale } from "@/lib/i18n/locales";

/**
 * The public tree. Nothing here or below reads a cookie, so every page in it
 * is prerendered and served from the cache (docs/ARCHITECTURE.md §3). Do not
 * add a session check to this tree: use the private tree for anything that
 * depends on who is asking.
 */
export default async function SiteLayout({ children, params }: LayoutProps<"/[locale]">) {
  if (!isValidLocale((await params).locale)) notFound();
  return <SiteChrome analytics>{children}</SiteChrome>;
}
