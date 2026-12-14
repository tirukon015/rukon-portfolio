import type { Metadata } from "next";
import { Document } from "@/components/layout/document";
import { SiteChrome } from "@/components/layout/site-chrome";
import { getContent } from "@/lib/i18n/content";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...defaultMetadata(getContent("en").site, "en"),
  robots: { index: false, follow: false },
};

/**
 * The owner's area. It has no language prefix and is in English only. Every
 * page here authenticates its own request; no analytics is loaded.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Document locale="en">
      <SiteChrome>{children}</SiteChrome>
    </Document>
  );
}
