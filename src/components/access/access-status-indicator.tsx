"use client";

import { useState } from "react";
import { ShieldCheck, LogOut } from "lucide-react";
import { useLocaleContext } from "@/components/locale-provider";
import type { UiDictionary } from "@/content/locales/en/ui";
import { localePath } from "@/lib/i18n/locales";

interface Props {
  isAuthorized: boolean;
  t: UiDictionary["access"];
}

export function AccessStatusIndicator({ isAuthorized, t }: Props) {
  const { locale } = useLocaleContext();
  const [loggingOut, setLoggingOut] = useState(false);

  if (!isAuthorized) return null;

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/access/logout", { method: "POST" });
    // A full page load, not a client-side navigation: it discards every
    // page the router has cached from the signed-in session, and it moves the
    // visitor from the session route tree back to the public one.
    window.location.assign(localePath(locale, "/?logged_out=true"));
  }

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between border-b border-accent/20 bg-accent-soft/80 backdrop-blur-md black:border-border-strong black:bg-bg-elevated black:backdrop-blur-none px-4 py-1.5 text-xs font-mono text-accent">
      <div className="flex items-center gap-2">
        <ShieldCheck size={13} className="shrink-0 text-accent" />
        <span className="font-semibold uppercase tracking-wider text-[11px]">
          {t.statusActive}
        </span>
        <span className="hidden sm:inline text-text-muted">· {t.statusUnlocked}</span>
      </div>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-muted transition-colors hover:text-text underline decoration-border-strong underline-offset-2"
      >
        <LogOut size={11} />
        <span>{loggingOut ? t.signingOut : t.lockAndExit}</span>
      </button>
    </div>
  );
}
