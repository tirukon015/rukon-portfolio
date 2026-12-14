"use client";

import NextLink from "next/link";
import { useLocaleContext } from "@/components/locale-provider";
import { localePath } from "@/lib/i18n/locales";

/**
 * A link inside the site. `href` is written without a language (`/work`), in
 * content and in components alike, and this adds the page's own. Use it
 * instead of `next/link`, so that no link can leave the visitor's language.
 */
export function Link({ href, ...props }: Omit<React.ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const { locale } = useLocaleContext();
  return <NextLink href={localePath(locale, href)} {...props} />;
}
