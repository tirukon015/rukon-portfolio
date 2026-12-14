"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const PAGES = [
  { href: "/admin/access-requests", label: "Access requests" },
  { href: "/admin/language-settings", label: "Language settings" },
];

/** Title, sign out, and the way between the admin pages. */
export function AdminHeader({ title }: { title: string }) {
  const pathname = usePathname();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="border-b border-border pb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            <ShieldCheck size={14} />
            <span>Admin Access Console</span>
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text">{title}</h1>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs text-text-muted transition-colors hover:border-border-strong hover:text-text"
        >
          <LogOut size={13} />
          <span>Sign Out</span>
        </button>
      </div>

      <nav aria-label="Admin pages" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {PAGES.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={cn(
              "py-1 underline-offset-8 transition-colors hover:text-text",
              pathname === href ? "text-text underline decoration-accent decoration-2" : "text-text-muted"
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
