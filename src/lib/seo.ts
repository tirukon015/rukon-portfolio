import "server-only";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { LOCALE_META, localePath, type Locale } from "@/lib/i18n/locales";
import { snippetLength } from "@/lib/snippet";

/** The English `site`, or a translation of it. */
type SiteContent = { readonly seoTitle: string; readonly metaDescription: string; readonly statement: string; readonly jobTitle: string };

export const BASE_URL = `https://${site.canonicalHost}`;

/** Absolute URL for a site-relative path. Schema.org wants absolute URLs. */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Share image of a project: its own artwork, or the generated card. */
export function projectShareImage(
  locale: Locale,
  project: { slug: string; name: string; tagline: string; shareImage?: { src: string; width: number; height: number; alt: string } },
) {
  if (project.shareImage) {
    const { src, width, height, alt } = project.shareImage;
    return { url: src, width, height, alt };
  }
  return {
    url: localePath(locale, `/work/${project.slug}/opengraph-image`),
    width: 1200,
    height: 630,
    alt: `${project.name}: ${project.tagline}`,
  };
}

/** Absolute URL of a page in one language. `path` is written without the language. */
export function pageUrl(locale: Locale, path: string): string {
  return absoluteUrl(localePath(locale, path));
}

export type Crumb = { name: string; href: string };

/**
 * The Person node.
 *
 * One definition, referenced by @id everywhere else, so an Article's author and
 * the site's publisher are the same entity rather than three lookalike copies.
 */
export const PERSON_ID = `${BASE_URL}/#person`;
export const WEBSITE_ID = `${BASE_URL}/#website`;

/**
 * Titles: the short brand, and only where it fits.
 *
 * A search result shows roughly 60 characters of a title. The root layout's
 * template appends the full name (23 characters), which pushed most article
 * and case-study titles past that. Pages with long titles of their own use
 * this instead, as an absolute title: the short brand when the whole still
 * fits, the page's own words alone when it does not.
 */
export const TITLE_MAX = 60;

/** Longest meta description a search result shows in full. */
export const DESCRIPTION_MAX = 160;

/**
 * Fits a description to DESCRIPTION_MAX characters and to the pixel width a
 * search result shows (snippet.ts), without cutting a clause in half.
 *
 * Text that fits is returned unchanged. Otherwise it is cut at the last
 * comma, semicolon, colon or full stop that fits, and closed with a full
 * stop, so what remains reads as a complete statement and is always a prefix
 * of the original. Only when no such break exists is it cut at a word.
 */
export function fitDescription(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.trim();
  const end = snippetLength(clean, max);
  if (end === clean.length) return clean;
  const head = clean.slice(0, end);
  const at = Math.max(head.lastIndexOf(", "), head.lastIndexOf("; "), head.lastIndexOf(": "), head.lastIndexOf(". "));
  if (at >= end * 0.6) return `${head.slice(0, at).replace(/[,;:.]+$/, "")}.`;
  const word = head.slice(0, -2);
  return `${word.slice(0, word.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}
export const TITLE_BRAND_SUFFIX = ` | ${site.shortName}`;

export function brandedTitle(title: string): string {
  return (title + TITLE_BRAND_SUFFIX).length <= TITLE_MAX ? title + TITLE_BRAND_SUFFIX : title;
}

export function personSchema(content: SiteContent) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: site.shortName,
    url: BASE_URL,
    /*
     * `email` intentionally omitted.
     *
     * The Person node is emitted on every page, /cv included, so putting the
     * address here published it in the page source of the very page that gates
     * it. schema.org does not require the field, and the site still offers a
     * contact route through the form and the footer link.
     */
    jobTitle: content.jobTitle,
    /*
     * No `worksFor`. The employer is confidential on the public site, and the
     * node used to name an Organization called "Established Malaysian
     * technology company": a description presented as an entity. An
     * organisation that cannot be named is left out, not invented. (It also
     * took a session check, which is what made every page dynamic.)
     */
    description: content.statement,
    // An 800 px JPEG of the portrait shown in the About section. The node
    // used to point at the 3.8 MB source PNG.
    image: absoluteUrl("/images/profile-800.jpg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cyberjaya",
      addressRegion: "Selangor",
      addressCountry: "MY",
    },
    // Education in progress (content/education.ts): a student there, so an
    // affiliation and not alumniOf.
    affiliation: { "@type": "CollegeOrUniversity", name: "University of Cyberjaya" },
    // The form on the homepage. The address itself is left out, as above.
    contactPoint: { "@type": "ContactPoint", contactType: "professional enquiries", url: `${BASE_URL}/en#contact` },
    knowsAbout: [
      "IT systems and operations",
      "IT support",
      "Web development",
      "Software development",
      "WMS and ERP-style operational systems",
      "Inventory and asset tracking systems",
      "Business process automation",
      "Excel workflow automation",
      "System deployment and maintenance",
      "Production management systems",
      "Operations software",
      "Full-stack web development",
      "Backend development",
      "API development",
      "Database design",
      "System architecture",
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Python",
      "FastAPI",
      "LLM application development",
      "Document processing",
      "PostgreSQL",
      "Supabase",
      "Row Level Security",
      "Progressive Web Apps",
      "Web Bluetooth",
      "Computer vision inspection",
      "Self-hosted deployment",
      "Swift",
      "SwiftUI",
      "iOS development",
      "C#",
      "ASP.NET Core",
      "Kotlin",
      "Docker",
      "Server monitoring",
      "Technical SEO",
      "Structured data",
      "Web accessibility",
      "Web performance",
    ],
    sameAs: [site.links.github, site.links.linkedin, site.links.twitter],
  };
}

/** One site in several languages: one id, described in the language of the page. */
export function websiteSchema(content: SiteContent, locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: BASE_URL,
    name: site.name,
    // Fallbacks for the site name a search result shows, in order.
    alternateName: [site.shortName, site.domain],
    description: content.statement,
    inLanguage: LOCALE_META[locale].bcp47,
    publisher: { "@id": PERSON_ID },
  };
}

export function breadcrumbSchema(crumbs: Crumb[], locale: Locale) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: pageUrl(locale, c.href),
    })),
  };
}

/** Wraps one or more nodes in a single @graph document. */
export function graph(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

/**
 * The default share image, generated by `src/app/opengraph-image.tsx`.
 *
 * Referenced explicitly rather than relied on implicitly: a route that defines
 * its own `openGraph` object replaces the parent's instead of merging into it,
 * so `locale` and `images` silently disappear from every child route unless
 * they are set again. This helper is what stops that happening per page.
 */
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.role}`,
};

export type OgInput = {
  /** The language the page's text is in. */
  locale: Locale;
  /** `ogLocale` codes of the page's translations. */
  alternateLocales?: string[];
  title: string;
  description: string;
  /**
   * The page's own canonical path. Left out only by the root layout's
   * fallback block, which is inherited by pages that are not a canonical URL
   * of anything (the 404 page): they must not claim another page's address.
   */
  url?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  /** Overrides the site default share image. */
  image?: { url: string; width: number; height: number; alt: string };
};

/** Open Graph block with the site-wide defaults already applied. */
export function openGraphFor(input: OgInput): Metadata["openGraph"] {
  return {
    // An article or project is shared under its own title: a feed (LinkedIn)
    // shows about one line, and `siteName` already says whose page it is.
    title: input.type === "article" ? input.title : `${input.title} | ${site.name}`,
    description: input.description,
    ...(input.url ? { url: input.url } : {}),
    siteName: site.name,
    locale: LOCALE_META[input.locale].ogLocale,
    ...(input.alternateLocales?.length ? { alternateLocale: input.alternateLocales } : {}),
    images: [input.image ?? OG_IMAGE],
    ...(input.type === "article"
      ? {
          type: "article" as const,
          authors: [site.name],
          ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
          ...(input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
          ...(input.section ? { section: input.section } : {}),
          ...(input.tags ? { tags: input.tags } : {}),
        }
      : { type: "website" as const }),
  };
}

/** "@handle", read from the profile link so there is one place to change it. */
const TWITTER_HANDLE = `@${site.links.twitter.split("/").pop()}`;

/** Twitter block with the site-wide defaults already applied. */
export function twitterFor(
  title: string,
  description: string,
  imageUrl: string = OG_IMAGE.url,
): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    creator: TWITTER_HANDLE,
    title,
    description,
    images: [imageUrl],
  };
}

/**
 * What a page gets unless it says otherwise.
 *
 * No canonical and no og:url here: these are inherited by every page that
 * does not set its own, and the 404 page is one of them. It used to announce
 * the homepage as its canonical URL.
 */
export function defaultMetadata(content: SiteContent, locale: Locale): Metadata {
  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: content.seoTitle,
      // Every other route supplies only its own name; this appends the rest.
      template: `%s | ${site.name}`,
    },
    description: content.metaDescription,
    authors: [{ name: site.name, url: BASE_URL }],
    creator: site.name,
    openGraph: {
      ...openGraphFor({ locale, title: content.seoTitle, description: content.metaDescription }),
      title: content.seoTitle,
    },
    twitter: twitterFor(content.seoTitle, content.metaDescription),
  };
}
