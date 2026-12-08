import { Hero } from "@/components/sections/hero";
import { FeaturedWork } from "@/components/sections/featured-work";
import { GithubActivity } from "@/components/sections/github-activity";
import { Capabilities } from "@/components/sections/capabilities";
import { Experience } from "@/components/sections/experience";
import { About } from "@/components/sections/about";
import { LatestWriting } from "@/components/sections/latest-writing";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import type { Metadata } from "next";
import { absoluteUrl, graph, openGraphFor, PERSON_ID, twitterFor, WEBSITE_ID } from "@/lib/seo";

/**
 * The homepage's own canonical URL and share block. The title and description
 * come from the root layout's defaults; these two are declared here, not
 * there, so that no other route inherits the homepage's address.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphFor({ title: site.role, description: site.metaDescription, url: "/" }),
    // The homepage titles itself fully rather than using the "X | Name" form.
    title: site.seoTitle,
  },
  twitter: twitterFor(site.seoTitle, site.metaDescription),
};

/**
 * The homepage carries a ProfilePage node (this page is about a person).
 *
 * Person and WebSite are declared once in the root layout and referenced here
 * by @id rather than repeated. The FAQPage node that used to sit here was
 * removed with the FAQ section: structured data has to mirror what a reader
 * can see, and the questions are no longer on this page.
 */
const homeSchema = graph({
  "@type": "ProfilePage",
  "@id": absoluteUrl("/"),
  url: absoluteUrl("/"),
  name: `${site.name}: ${site.role}`,
  description: site.statement,
  inLanguage: "en-MY",
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <FeaturedWork />
      {/*
        The calendar is fetched on the server, cached for an hour, and fails
        soft inside its own data function, so it renders inline. A Suspense
        boundary here made the prerender stream the section into a hidden
        container that was never revealed.
      */}
      <GithubActivity />
      <Capabilities />
      <Experience />
      <About />
      <LatestWriting />
      <Contact />
    </>
  );
}
