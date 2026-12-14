import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { AccessRequestForm } from "@/components/access/access-request-form";
import { pageMetadata } from "@/lib/i18n/page-metadata";
import { getI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({
    locale,
    path: "/access",
    title: t.seo.accessTitle,
    description: t.seo.accessDescription,
    noindex: true,
  });
}

export default async function AccessPage() {
  const t = (await getI18n()).t.access;
  const crumbs = [
    { name: t.homeCrumb, href: "/" },
    { name: t.requestCrumb, href: "/access" },
  ];

  return (
    <div className="pt-6 pb-20 sm:pb-24 lg:pb-32">
      <Container className="max-w-3xl">
        <Breadcrumbs items={crumbs} />

        <div className="mt-8">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {t.eyebrow}
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            {t.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            {t.description}
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-bg-elevated p-8 sm:p-10 shadow-[var(--shadow-card)]">
          <AccessRequestForm t={t} />
        </div>
      </Container>
    </div>
  );
}
