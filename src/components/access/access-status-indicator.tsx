"use client";

import { useState } from "react";
import { ShieldCheck, LogOut } from "lucide-react";

interface Props {
  isAuthorized: boolean;
}

export function AccessStatusIndicator({ isAuthorized }: Props) {
  const [loggingOut, setLoggingOut] = useState(false);

  if (!isAuthorized) return null;

  async function handleLogout() {
    setLoggingOut(true);
    await fetch("/api/access/logout", { method: "POST" });
    // A full page load, not a client-side navigation: it discards every
    // page the router has cached from the signed-in session, and it moves the
    // visitor from the session route tree back to the public one.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- the full load is the point
    window.location.assign("/?logged_out=true");
  }

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between border-b border-accent/20 bg-accent-soft/80 backdrop-blur-md black:border-border-strong black:bg-bg-elevated black:backdrop-blur-none px-4 py-1.5 text-xs font-mono text-accent">
      <div className="flex items-center gap-2">
        <ShieldCheck size={13} className="shrink-0 text-accent" />
        <span className="font-semibold uppercase tracking-wider text-[11px]">
          Authorized Access Active
        </span>
        <span className="hidden sm:inline text-text-muted">· Original client and business records unlocked</span>
      </div>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-muted transition-colors hover:text-text underline decoration-border-strong underline-offset-2"
      >
        <LogOut size={11} />
        <span>{loggingOut ? "Signing out…" : "Lock & Exit"}</span>
      </button>
    </div>
  );
}
