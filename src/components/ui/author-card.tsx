import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Link } from "@/components/ui/link";
import { ShareLinks } from "@/components/ui/share-links";
import { getI18n } from "@/lib/i18n/server";

const link = "inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-accent-strong";

/**
 * Who wrote this and how to reach them, at the end of an article or project.
 *
 * Most visitors from a LinkedIn post land here and not on the homepage, where
 * the introduction and the contact form are. Server component, existing text
 * only.
 *
 * `path` is the page's own, without a language.
 */
export async function AuthorCard({ path, className }: { path: string; className?: string }) {
  const { locale, t, content } = await getI18n();
  const { site, footer } = content;
  return (
    <aside aria-label={site.name} className={className}>
      <div className="rounded-lg border border-border bg-bg-elevated p-6">
        <p className="text-sm leading-relaxed text-text-muted">{footer.bio}</p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <li className="flex">
            <Link href="/#contact" className="text-sm font-medium text-accent-strong transition-colors hover:text-accent">
              {t.nav.contact}
            </Link>
          </li>
          <li className="flex">
            <Link href="/#about" className={link}>
              {t.nav.about}
            </Link>
          </li>
          <li className="flex">
            <a href={site.links.linkedin} target="_blank" rel="me noopener noreferrer" className={link}>
              <LinkedinIcon size={14} /> LinkedIn
            </a>
          </li>
          <li className="flex">
            <a href={site.links.github} target="_blank" rel="me noopener noreferrer" className={link}>
              <GithubIcon size={14} /> GitHub
            </a>
          </li>
        </ul>
        <div className="mt-5 border-t border-border pt-4">
          <ShareLinks locale={locale} path={path} />
        </div>
      </div>
    </aside>
  );
}
