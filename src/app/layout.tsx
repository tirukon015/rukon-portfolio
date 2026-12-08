import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import {
  BASE_URL,
  graph,
  openGraphFor,
  personSchema,
  twitterFor,
  websiteSchema,
} from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = site.seoTitle;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: siteTitle,
    // Every other route supplies only its own name; this appends the rest.
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  /*
   * No canonical and no og:url here. Metadata set in the root layout is
   * inherited by every route that does not set its own, and the 404 page is
   * one of them: it was announcing the homepage as its canonical URL. The
   * homepage declares both in src/app/page.tsx.
   */
  authors: [{ name: site.name, url: BASE_URL }],
  creator: site.name,
  openGraph: {
    ...openGraphFor({ title: site.role, description: site.metaDescription }),
    title: siteTitle,
  },
  twitter: twitterFor(siteTitle, site.metaDescription),
};

/**
 * The document shell, and nothing that depends on the request. It reads no
 * cookie and no header, on purpose: a session check here made every page on
 * the site dynamic and uncacheable. The header, footer, session bar and
 * analytics are in `SiteChrome`, rendered by the layout of each route tree
 * (app/(site) and app/private; see docs/ARCHITECTURE.md §3).
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-MY"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Without JavaScript the reveal observer never runs; show content as-is. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col bg-bg text-text">
        <JsonLd data={graph(personSchema(), websiteSchema())} />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          themes={["light", "dark", "black"]}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
