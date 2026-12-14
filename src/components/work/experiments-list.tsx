import { ArrowRight } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { Link } from "@/components/ui/link";

/**
 * Experiments and personal tools: small things built outside the main work.
 *
 * Deliberately a plain list under the project cards, not cards of its own, so
 * a tool written in a weekend never reads as equal to a production system.
 * Rows mirror the "Other work" list on the homepage. Server component.
 */
export async function ExperimentsList() {
  const { t, content } = await getI18n();
  const { experiments } = content;
  if (experiments.length === 0) return null;
  return (
    <section aria-labelledby="experiments-heading" className="mt-16 border-t border-border pt-10 sm:mt-20">
      <h2 id="experiments-heading" className="text-2xl font-semibold tracking-tight text-text">
        {t.work.experimentsHeading}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
        {t.work.experimentsDescription}
      </p>
      <ul className="mt-4 divide-y divide-border">
        {experiments.map((item) => (
          <li key={item.name} className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
            <div className="sm:col-span-3">
              <h3 className="text-lg font-semibold tracking-tight text-text">{item.name}</h3>
              {item.meta ? (
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-text-faint">{item.meta}</p>
              ) : null}
            </div>
            <p className="text-sm leading-relaxed text-text-muted sm:col-span-7">{item.summary}</p>
            {item.href ? (
              <div className="sm:col-span-2 sm:text-right">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent-strong"
                >
                  {t.work.writeUp} <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
