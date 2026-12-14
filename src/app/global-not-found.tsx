import type { Metadata } from "next";
import { Document } from "@/components/layout/document";
import { SiteChrome } from "@/components/layout/site-chrome";
import { NotFoundView } from "@/components/pages/not-found";
import { getContent } from "@/lib/i18n/content";
import { getUiDictionary } from "@/lib/i18n/dictionaries";
import { defaultMetadata } from "@/lib/seo";

/** No canonical: a 404 must not claim another page's address. */
export const metadata: Metadata = {
  ...defaultMetadata(getContent("en").site, "en"),
  title: `${getUiDictionary("en").errors.notFoundTitle} | ${getContent("en").site.name}`,
  robots: { index: false, follow: true },
};

/**
 * The 404 for an address outside every language (`/wp-admin`), so there is no
 * language to show it in but English. Inside a language, app/[locale] has its
 * own.
 */
export default function GlobalNotFound() {
  return (
    <Document locale="en">
      <SiteChrome analytics>
        <NotFoundView />
      </SiteChrome>
    </Document>
  );
}
