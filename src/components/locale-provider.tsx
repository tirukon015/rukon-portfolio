"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/lib/i18n/locales";
import type { UiDictionary } from "@/content/locales/en/ui";

type Value = {
  locale: Locale;
  /** Only what a client component cannot be handed as a prop (the error boundary). */
  errors: UiDictionary["errors"];
};

const LocaleContext = createContext<Value | null>(null);

/** Rendered once, by the document shell. Holds the page's language for client components. */
export function LocaleProvider({ children, ...value }: Value & { children: React.ReactNode }) {
  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocaleContext(): Value {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("LocaleProvider is missing");
  return value;
}
