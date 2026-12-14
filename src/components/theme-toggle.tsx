"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Check, Eclipse, Moon, Sun, type LucideIcon } from "lucide-react";
import type { UiDictionary } from "@/content/locales/en/ui";
import { fill } from "@/lib/i18n/text";
import { useMounted } from "@/lib/use-mounted";

/**
 * The three themes, in the order the menu lists them. The values are the
 * `data-theme` attribute values the stylesheet keys on (globals.css) and the
 * strings next-themes stores, so "light" and "dark" preferences saved before
 * the third theme existed keep working unchanged.
 */
export const THEMES = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "black", Icon: Eclipse },
] as const satisfies readonly { value: string; Icon: LucideIcon }[];

type ThemeValue = (typeof THEMES)[number]["value"];

const isThemeValue = (value: string | undefined): value is ThemeValue =>
  THEMES.some((t) => t.value === value);

/**
 * Theme selector: one icon button, the size the old two-state toggle was,
 * opening a three-item menu. A menu rather than a cycle, so each theme is
 * named and the active one is marked, not guessed from an icon.
 */
export function ThemeToggle({ className, t }: { className?: string; t: UiDictionary["theme"] }) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  // Avoid a hydration mismatch: the real theme is only known client-side.
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();

  // "system" (the default for a new visitor) and anything unrecognised in
  // storage resolve to what the page is actually showing: light or dark.
  const active: ThemeValue = isThemeValue(theme) ? theme : resolvedTheme === "light" ? "light" : "dark";
  const current = THEMES.find((t) => t.value === active) ?? THEMES[1];

  useEffect(() => {
    if (!open) return;
    itemRefs.current[THEMES.findIndex((t) => t.value === active)]?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
    // `active` is read once on opening, to place focus; it must not re-run this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const moveFocus = (from: number, delta: number) => {
    const next = (from + delta + THEMES.length) % THEMES.length;
    itemRefs.current[next]?.focus();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={mounted ? fill(t.currentAria, { theme: t[current.value] }) : t.change}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
        className={
          className ??
          "grid h-9 w-9 place-items-center rounded-full border border-border-strong text-text-muted transition-colors hover:text-text"
        }
      >
        {mounted ? <current.Icon size={16} /> : <span className="block h-4 w-4" aria-hidden="true" />}
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={t.menuAria}
          className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-border-strong bg-bg-elevated p-1 shadow-[var(--shadow-lift)]"
          onBlur={(event) => {
            // Tabbing out of the menu closes it.
            if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
          }}
        >
          {THEMES.map(({ value, Icon }, index) => {
            const selected = value === active;
            return (
              <button
                key={value}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                data-theme-option={value}
                onClick={() => {
                  setTheme(value);
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    moveFocus(index, 1);
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    moveFocus(index, -1);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    itemRefs.current[0]?.focus();
                  } else if (event.key === "End") {
                    event.preventDefault();
                    itemRefs.current[THEMES.length - 1]?.focus();
                  }
                }}
                className={`flex min-h-10 w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-bg-elevated-2 hover:text-text ${
                  selected ? "text-text" : "text-text-muted"
                }`}
              >
                <Icon size={15} aria-hidden="true" />
                <span className="flex-1 whitespace-nowrap">{t[value]}</span>
                {selected ? <Check size={14} aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
