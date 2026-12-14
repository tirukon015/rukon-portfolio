import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import { LocaleProvider } from "@/components/locale-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { ThemeProvider } from "@/components/theme-provider";
import { getContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/dictionaries";
import { LOCALE_META, type Locale } from "@/lib/i18n/locales";
import { graph, personSchema, websiteSchema } from "@/lib/seo";
import "@/app/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
/** Only Bangla pages set this variable, so no other page downloads the file. */
const bengali = Noto_Sans_Bengali({ variable: "--font-bengali", subsets: ["bengali"], preload: false });

/**
 * The document shell, and nothing that depends on the request. It reads no
 * cookie and no header, on purpose: a session check here made every page on
 * the site dynamic and uncacheable. The header, footer, session bar and
 * analytics are in `SiteChrome`, rendered by the layout of each route tree.
 *
 * Shared by the three places that own an <html> element: app/[locale], the
 * admin area and the global 404 (docs/ARCHITECTURE.md §3).
 */
export function Document({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { site } = getContent(locale);
  return (
    <html
      lang={LOCALE_META[locale].bcp47}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${locale === "bn" ? bengali.variable : ""} h-full antialiased`}
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's <head> */}
      <head>
        {/* Without JavaScript the reveal observer never runs; show content as-is. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col bg-bg text-text">
        <JsonLd data={graph(personSchema(site), websiteSchema(site, locale))} />
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem themes={["light", "dark", "black"]}>
          <LocaleProvider locale={locale} errors={getUiDictionary(locale).errors}>
            {children}
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
