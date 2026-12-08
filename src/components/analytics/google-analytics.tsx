"use client";

import { usePathname } from "next/navigation";
import { GoogleAnalytics as GoogleTag } from "@next/third-parties/google";

/**
 * Google Analytics 4, loaded through the official Google tag component.
 *
 * Whether it is rendered at all is decided on the server in the root layout
 * (measurement ID set, no authorized or admin session). The only thing decided
 * here is the path: a document that loads on /admin never loads the tag, so
 * the admin sign-in screen is not counted either.
 *
 * Page views are not sent from code. GA4 Enhanced Measurement ("Page changes
 * based on browser history events") counts client-side navigations itself; a
 * manual page_view here would count every navigation twice.
 */
export function GoogleAnalytics({ gaId }: { gaId: string }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <GoogleTag gaId={gaId} />;
}
