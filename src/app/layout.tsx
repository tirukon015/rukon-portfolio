import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { AccessStatusIndicator } from "@/components/access/access-status-indicator";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { isAdminSession, isAuthorizedSession } from "@/lib/confidentiality/auth";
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

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const isAuthorized = await isAuthorizedSession();

  // Analytics loads only when a measurement ID is configured (production), and
  // never for an authorized session, whose pages show confidential names that
  // must not reach a third party, or for the owner's own admin session.
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const analyticsEnabled = Boolean(gaId) && !isAuthorized && !(await isAdminSession());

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
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <AccessStatusIndicator isAuthorized={isAuthorized} />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
        {analyticsEnabled && gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
