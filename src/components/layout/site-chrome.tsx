import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AccessStatusIndicator } from "@/components/access/access-status-indicator";
import { publishedLocales } from "@/lib/i18n/page-config";
import { getI18n } from "@/lib/i18n/server";
import { AnalyticsOptOut, GoogleAnalytics } from "@/components/analytics/google-analytics";

/**
 * Everything around a page: the session bar, header, <main>, footer and the
 * analytics tag. It lives here, not in the root layout, because the two route
 * trees need different versions of it (docs/ARCHITECTURE.md §3):
 *
 *   app/[locale]/(site)      <SiteChrome analytics>         no session read
 *   app/[locale]/private     <SiteChrome isAuthorized={…}>  session verified
 *   app/admin                <SiteChrome>                   English, no analytics
 *   app/global-not-found     <SiteChrome analytics>         English
 *
 * Analytics loads only when a measurement ID is configured (production) and
 * only from the public tree. The session tree never renders the tag: its
 * pages can show confidential names, which must not reach a third party, and
 * the owner's own admin session is routed there too.
 */
export async function SiteChrome({
  children,
  isAuthorized = false,
  analytics = false,
}: {
  children: React.ReactNode;
  isAuthorized?: boolean;
  analytics?: boolean;
}) {
  const { t } = await getI18n();
  const languages = await publishedLocales();
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return (
    <>
      <AccessStatusIndicator isAuthorized={isAuthorized} t={t.access} />
      <Header t={{ nav: t.nav, theme: t.theme, language: t.language }} languages={languages} />
      <main className="flex-1">{children}</main>
      <Footer />
      {gaId ? analytics ? <GoogleAnalytics gaId={gaId} /> : <AnalyticsOptOut gaId={gaId} /> : null}
    </>
  );
}
