import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CopyPromptButton } from "@/components/copy-prompt-button";
import { projects } from "@/content/projects";
import { site, nav, footer } from "@/content/site";
import { askAiHref, askAiProviders } from "@/lib/ask-ai";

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
export function Footer() {
  const footerProjects = footer.projectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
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
              Not sure yet? Ask your AI about me
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted">
              Opens ChatGPT, Claude, Gemini, Perplexity, Grok, Copilot or Le Chat with a question about my work and
              this site. Read what it says, then decide.
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-7 lg:justify-end">
            {askAiProviders.map((provider) => (
              <li key={provider.name}>
                <a
                  href={askAiHref(provider.base)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${provider.name}: ask about ${site.shortName} (opens in a new tab)`}
                  className="inline-flex items-center rounded-full border border-border-strong px-4 py-2 text-[13px] font-medium text-text transition-colors duration-200 hover:border-accent hover:text-accent-strong"
                >
                  {provider.name}
                </a>
              </li>
            ))}
            <li>
              <CopyPromptButton />
            </li>
          </ul>
        </section>

        {/* Brand, projects, pages. */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="text-[15px] font-semibold tracking-tight text-text"
              aria-label={`${site.name}, home`}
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
              Projects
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
                  All projects <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col gap-10 lg:col-span-3">
            <nav aria-labelledby="footer-pages">
              <h3 id="footer-pages" className={columnTitle}>
                Pages
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={columnLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-ai">
              <h3 id="footer-ai" className={columnTitle}>
                For AI tools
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
          <nav aria-label="Elsewhere">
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
