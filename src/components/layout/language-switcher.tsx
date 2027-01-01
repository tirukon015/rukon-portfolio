"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Languages } from "lucide-react";
import { useLocaleContext } from "@/components/locale-provider";
import type { UiDictionary } from "@/content/locales/en/ui";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE } from "@/lib/i18n/config";
import { LOCALE_META, localePath, stripLocalePrefix, type Locale } from "@/lib/i18n/locales";
import { fill } from "@/lib/i18n/text";
import { cn } from "@/lib/utils";

/** The visitor's own choice, which from now on beats the country rule on `/`. */
function remember(locale: Locale) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

/**
 * Language menu: each language by its own name, linking to this same page in
 * it. Not rendered while only one language is published, because a menu with
 * one entry is not a choice.
 *
 * The entries are in the page from the start (hidden until opened) and are
 * real links, so a crawler can follow them.
 * They are plain anchors, not router links: another language is another
 * document, with its own <html lang>.
 *
 * The header holds two of these, for wide and narrow screens. `linksWhenOpen`
 * leaves the entries of the second one out until it is opened, so each page
 * has one set of language links in its HTML and not two.
 */
export function LanguageSwitcher({
  languages,
  t,
  className,
  linksWhenOpen = false,
}: {
  languages: readonly Locale[];
  t: UiDictionary["language"];
  className?: string;
  linksWhenOpen?: boolean;
}) {
  const { locale } = useLocaleContext();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // The admin area and the global 404 have no language in their address.
  if (languages.length < 2 || !stripLocalePrefix(pathname).locale) return null;

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        // Starts with the code the button shows, so voice control can name it.
        aria-label={`${locale.toUpperCase()}: ${fill(t.currentAria, { language: LOCALE_META[locale].nativeName })}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2 font-mono text-xs uppercase text-text-muted transition-colors hover:text-text",
          className
        )}
      >
        <Languages size={16} aria-hidden="true" />
        {locale}
      </button>

      <nav
        id={menuId}
        hidden={!open}
        aria-label={t.menuAria}
        className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-border-strong bg-bg-elevated p-1 shadow-[var(--shadow-lift)]"
      >
        {open || !linksWhenOpen ? (
          <ul>
            {languages.map((language) => {
              const current = language === locale;
              return (
                <li key={language}>
                  <a
                    // The same page. The query and anchor are added on click:
                    // reading them during render would differ from the server's HTML.
                    href={localePath(language, pathname)}
                    hrefLang={LOCALE_META[language].bcp47}
                    lang={LOCALE_META[language].bcp47}
                    aria-current={current ? "true" : undefined}
                    onClick={(event) => {
                      remember(language);
                      event.currentTarget.search = window.location.search;
                      event.currentTarget.hash = window.location.hash;
                    }}
                    className={cn(
                      "flex min-h-10 items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-bg-elevated-2 hover:text-text",
                      current ? "text-text" : "text-text-muted"
                    )}
                  >
                    <span className="flex-1 whitespace-nowrap">{LOCALE_META[language].nativeName}</span>
                    {current ? <Check size={14} aria-hidden="true" /> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : null}
      </nav>
    </div>
  );
}
