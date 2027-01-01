import { Geist, Geist_Mono } from "next/font/google";
import { preload } from "react-dom";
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
/**
 * Bangla pages only. The font is declared in globals.css and not through
 * next/font, which preloads a layout's font for every language or for none:
 * without a preload the text was drawn twice, the second time when the font
 * had been found through the stylesheet.
 */
const BENGALI_FONT = "/fonts/noto-sans-bengali-bengali-400-700.woff2";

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
  if (locale === "bn") preload(BENGALI_FONT, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html
      lang={LOCALE_META[locale].bcp47}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
