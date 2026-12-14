import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/layout/site-chrome";
import { isAuthorizedSession } from "@/lib/confidentiality/auth";
import { isValidLocale } from "@/lib/i18n/locales";

/**
 * The session tree: the same pages as ../(site), rendered per request after
 * the visitor's session is verified. `src/proxy.ts` rewrites a request here
 * when it carries a session cookie, and answers 404 to anyone who asks for
 * /private directly. The cookie's presence proves nothing; the check below
 * and the one in each page do. A cookie that does not verify gets the public
 * projection, with no session bar.
 *
 * Reading the cookie makes every route under this layout dynamic, so none of
 * it is ever prerendered or stored in a shared cache.
 */
export default async function PrivateLayout({ children, params }: LayoutProps<"/[locale]">) {
  if (!isValidLocale((await params).locale)) notFound();
  const isAuthorized = await isAuthorizedSession();
  return <SiteChrome isAuthorized={isAuthorized}>{children}</SiteChrome>;
}
