import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { site } from "@/content/site";
import { getI18n } from "@/lib/i18n/server";

/** The 404 message. The caller supplies the header and footer. */
export async function NotFoundView() {
  const { t } = await getI18n();
  return (
    <div className="pt-6 pb-24 sm:pb-32">
      <Container className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">404</span>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
          {t.errors.notFoundHeading}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted">
          {t.errors.notFoundBody}
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <li>
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent-strong">
              {t.errors.home} <ArrowRight size={14} />
            </Link>
          </li>
          <li>
            <Link href={site.workHref} className="inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent-strong">
              {t.errors.work} <ArrowRight size={14} />
            </Link>
          </li>
          <li>
            <Link href={site.blogHref} className="inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent-strong">
              {t.errors.writing} <ArrowRight size={14} />
            </Link>
          </li>
        </ul>
      </Container>
    </div>
  );
}
