import { Share2 } from "lucide-react";
import { NativeShare } from "@/components/ui/native-share";
import { pendingUi } from "@/content/locales/en/ui-pending";
import { shareTargets } from "@/lib/campaign";
import type { Locale } from "@/lib/i18n/locales";
import { pageUrl } from "@/lib/seo";

const link = "text-sm text-text-muted transition-colors hover:text-accent-strong";

/**
 * Share this page: plain links to each network's own share dialog, plus the
 * device's share sheet where the browser has one. No network script, cookie or
 * counter is loaded.
 *
 * What is visible is an icon and brand names, the same in every language. The
 * words a screen reader adds are English until translated (ui-pending.ts) and
 * marked as such.
 *
 * `path` is the page's own, without a language.
 */
export function ShareLinks({ locale, path }: { locale: Locale; path: string }) {
  const url = pageUrl(locale, path);
  return (
    <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-5">
      <li className="flex text-text-faint">
        <Share2 size={14} aria-hidden="true" />
      </li>
      {shareTargets(url).map((target) => (
        <li key={target.name} className="flex">
          <a href={target.href} target="_blank" rel="noopener noreferrer" className={link}>
            <span className="sr-only" lang="en">
              {pendingUi.share.on}{" "}
            </span>
            {target.name}
          </a>
        </li>
      ))}
      <NativeShare url={url} label={pendingUi.share.more} className={link} />
    </ul>
  );
}
