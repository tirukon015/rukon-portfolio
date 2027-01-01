import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { CVAccess } from "@/components/sections/cv-access";
import { TranslationNotice } from "@/components/ui/translation-notice";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";
import { breadcrumbSchema, graph } from "@/lib/seo";

/**
 * The title and description deliberately say nothing the CV contains. No
 * contact details, no address, no employment detail: metadata is public by
 * definition, and duplicating protected content into it would undo the gate
 * on the page below.
 */
export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  // The page is fine to index; the document behind it is not, and the
  // document route sets its own noindex header.
  return pageMetadata({ locale, path: "/cv", title: t.seo.cvTitle, description: t.seo.cvDescription });
}

export default async function CVPage() {
  const { locale, t, content } = await getI18n();
  const crumbs = [
    { name: t.cv.homeCrumb, href: "/" },
    { name: t.cv.cvCrumb, href: "/cv" },
  ];

  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs, locale))} />
      <div className="border-b border-border pt-6">
        <Container>
          <Breadcrumbs items={crumbs} />
        </Container>
      </div>
      <TranslationNotice path="/cv" />
      <CVAccess cv={content.cv} t={t.cv} />
    </>
  );
}
