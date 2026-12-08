import { SiteChrome } from "@/components/layout/site-chrome";

/**
 * The public tree. Nothing here or below reads a cookie, so every page in it
 * is prerendered and served from the cache (docs/ARCHITECTURE.md §3). Do not
 * add a session check to this tree: use app/private for anything that
 * depends on who is asking.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteChrome analytics>{children}</SiteChrome>;
}
