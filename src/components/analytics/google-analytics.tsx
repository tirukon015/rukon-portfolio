"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

/**
 * Google Analytics 4, loaded through the official Google tag component.
 *
 * Whether it is rendered at all is decided by `SiteChrome`: only when a
 * measurement ID is set, and only in the public route tree, never in the
 * session tree (authorized or admin session). The only thing decided
 * here is the path: a document that loads on /admin never loads the tag, so
 * the admin sign-in screen is not counted either.
 *
 * Page views are not sent from code. GA4 Enhanced Measurement ("Page changes
 * based on browser history events") counts client-side navigations itself; a
 * manual page_view here would count every navigation twice.
 */
export function GoogleAnalytics({ gaId }: { gaId: string }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") || !GA_ID.test(gaId)) return null;
  // The same tag and configuration as Google's snippet, loaded once the page
  // has finished loading and the browser is idle ("lazyOnload"), so its
  // ~180 KB script never competes with the page's own first paint. It used
  // to load right after hydration, with a preload in the <head>. Page views
  // are still recorded: the queued config call runs when the script arrives.
  return (
    <>
      <Script id="ga-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
    </>
  );
}

/** A GA4 measurement ID. Checked because it is written into an inline script. */
const GA_ID = /^G-[A-Z0-9]{4,16}$/;

/**
 * Rendered by the session tree in place of the tag. The tag is never loaded
 * there, but a visitor can arrive by client-side navigation from a public page
 * that already loaded it (the owner signing in at /admin, for one). Google's
 * documented per-property switch stops that copy sending anything further.
 * A full page load, which is how sign-out leaves the session tree, clears it.
 */
export function AnalyticsOptOut({ gaId }: { gaId: string }) {
  useEffect(() => {
    const flags = window as unknown as Record<string, boolean>;
    flags[`ga-disable-${gaId}`] = true;
  }, [gaId]);
  return null;
}
