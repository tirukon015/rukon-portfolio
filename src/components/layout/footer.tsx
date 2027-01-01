import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import { nav } from "@/content/site";
import { askAiHref, askAiProviders } from "@/lib/ask-ai";
import { getI18n } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/text";
import { Link } from "@/components/ui/link";

const columnTitle = "font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint";
const columnLink = "text-sm text-text-muted transition-colors hover:text-text";

/**
 * The site footer: an "ask your AI" band, three columns, and a bottom bar.
 *
 * Server component; the copy button is the only client piece. The Projects
 * column is read from the public project data (sanitised names, no hidden
 * project), so it can only link to pages that exist. Machine-readable views
 * (`/llms.txt`, `/llms-full.txt`, `/index.md`, `/feed.xml`) are route
 * handlers, so they are plain anchors rather than `Link`s.
 */
export async function Footer() {
  const { t: ui, content } = await getI18n();
  const { site, footer } = content;
  const t = ui.footer;
  const footerProjects = footer.projectSlugs
    .map((slug) => content.project(slug))
    .filter((p) => p !== undefined);

  return (
    <footer className="border-t border-border">
      <Container className="py-14 sm:py-16">
        {/* Ask your AI about me. */}
        <section
          aria-labelledby="ask-ai-heading"
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-5">
            <h2 id="ask-ai-heading" className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
              {t.askAiHeading}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted">
              {t.askAiDescription}
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-7 lg:justify-end">
            {askAiProviders.map((provider) => (
              <li key={provider.name}>
                <a
                  href={askAiHref(provider.base)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={fill(t.askAiProviderAria, { provider: provider.name, name: site.shortName })}
                  className="inline-flex items-center rounded-full border border-border-strong px-4 py-2 text-[13px] font-medium text-text transition-colors duration-200 hover:border-accent hover:text-accent-strong"
                >
                  {provider.name}
                </a>
              </li>
            ))}
            <li>
              <CopyPromptButton labels={{ copy: t.copyPrompt, copied: t.copied, failed: t.copyFailed }} />
            </li>
          </ul>
        </section>

        {/* Brand, projects, pages. */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="text-[15px] font-semibold tracking-tight text-text"
              aria-label={fill(ui.nav.homeAria, { name: site.name })}
            >
              {site.shortName}
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">{footer.bio}</p>
          </div>

          <nav aria-labelledby="footer-projects" className="lg:col-span-4">
            <h3 id="footer-projects" className={columnTitle}>
              {t.projectsHeading}
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {footerProjects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className={columnLink}>
                    {project.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={site.workHref}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-text transition-colors hover:text-accent-strong"
                >
                  {t.allProjects} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-10 lg:col-span-3">
            <nav aria-labelledby="footer-pages">
              <h3 id="footer-pages" className={columnTitle}>
                {t.pagesHeading}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={columnLink}>
                      {ui.nav[item.key]}
                    </Link>
                  </li>
                ))}
                {/* Not in the header's list, so this is the page's one site-wide link. */}
                <li>
                  <Link href="/github" className={columnLink}>
                    {ui.githubPage.title}
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-labelledby="footer-ai">
              <h3 id="footer-ai" className={columnTitle}>
                {t.aiToolsHeading}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {footer.aiLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={columnLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar. */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label={t.elsewhereAria}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footer.social.map((item) => (
                <li key={item.href}>
                  {item.href.startsWith("mailto:") ? (
                    <a href={item.href} className={columnLink}>
                      {item.label}
                    </a>
                  ) : (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={columnLink}>
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <p className="font-mono text-[11px] text-text-faint">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
