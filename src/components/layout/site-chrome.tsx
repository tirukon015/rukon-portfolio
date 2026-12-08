import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AccessStatusIndicator } from "@/components/access/access-status-indicator";
import { AnalyticsOptOut, GoogleAnalytics } from "@/components/analytics/google-analytics";

/**
 * Everything around a page: the session bar, header, <main>, footer and the
 * analytics tag. It lives here, not in the root layout, because the two route
 * trees need different versions of it (docs/ARCHITECTURE.md §3):
 *
 *   app/(site)/layout.tsx    <SiteChrome analytics>         no session read
 *   app/private/layout.tsx   <SiteChrome isAuthorized={…}>  session verified
 *   app/not-found.tsx        <SiteChrome analytics>         the root 404
 *
 * Analytics loads only when a measurement ID is configured (production) and
 * only from the public tree. The session tree never renders the tag: its
 * pages can show confidential names, which must not reach a third party, and
 * the owner's own admin session is routed there too.
 */
export function SiteChrome({
  children,
  isAuthorized = false,
  analytics = false,
}: {
  children: React.ReactNode;
  isAuthorized?: boolean;
  analytics?: boolean;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return (
    <>
      <AccessStatusIndicator isAuthorized={isAuthorized} />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      {gaId ? analytics ? <GoogleAnalytics gaId={gaId} /> : <AnalyticsOptOut gaId={gaId} /> : null}
    </>
  );
}
