"use client";

import { useState } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useLocaleContext } from "@/components/locale-provider";
import { localePath } from "@/lib/i18n/locales";

type Props = Omit<React.ComponentProps<typeof NextLink>, "href"> & { href: string };

/**
 * A link inside the site. `href` is written without a language (`/work`), in
 * content and in components alike, and this adds the page's own. Use it
 * instead of `next/link`, so that no link can leave the visitor's language.
 *
 * Links to the homepage are not prefetched on sight. The header has four of
 * them (the name, and the Work, About and Contact sections), so every page
 * used to fetch the whole homepage, the largest page of the site (36 KB, 280 KB
 * decoded), while it was itself still starting up. They are prefetched when
 * the visitor points at, focuses or touches one. Other links keep Next's
 * default.
 */
export function Link({ href, ...props }: Props) {
  if (href === "/" || href.startsWith("/#")) return <HomeLink href={href} {...props} />;
  return <LocaleLink href={href} {...props} />;
}

function LocaleLink({ href, ...props }: Props) {
  const { locale } = useLocaleContext();
  return <NextLink href={localePath(locale, href)} {...props} />;
}

function HomeLink({ href, prefetch, onMouseEnter, onFocus, onTouchStart, ...props }: Props) {
  const { locale } = useLocaleContext();
  const pathname = usePathname();
  const [wanted, setWanted] = useState(false);
  const home = localePath(locale, "/");

  // Already on the homepage: a section link is a plain anchor. Through the
  // router it would fetch the page again before scrolling.
  const Anchor = pathname === home && href !== "/" ? "a" : NextLink;
  const routerProps = Anchor === "a" ? {} : { prefetch: prefetch ?? (wanted ? undefined : false) };
  return (
    <Anchor
      href={localePath(locale, href)}
      onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
        setWanted(true);
        onMouseEnter?.(e);
      }}
      onFocus={(e: React.FocusEvent<HTMLAnchorElement>) => {
        setWanted(true);
        onFocus?.(e);
      }}
      onTouchStart={(e: React.TouchEvent<HTMLAnchorElement>) => {
        setWanted(true);
        onTouchStart?.(e);
      }}
      {...routerProps}
      {...props}
    />
  );
}
