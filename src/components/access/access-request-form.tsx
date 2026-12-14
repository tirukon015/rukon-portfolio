"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocaleContext } from "@/components/locale-provider";
import type { UiDictionary } from "@/content/locales/en/ui";
import { apiMessage } from "@/lib/i18n/api-message";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function AccessRequestForm({ t }: { t: UiDictionary["access"] }) {
  const i18n = useLocaleContext();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !reason) {
      setStatus("error");
      setErrorMessage(t.errRequired);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/access/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, role, reason }),
      });

      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(apiMessage(i18n, res.status, json.error) ?? t.errFailed);
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(t.errNetwork);
    }
  }

  if (status === "success") {
    return (
      <div className="py-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="mt-4 text-xl font-semibold text-text">{t.successTitle}</h3>
        <p className="mt-2 text-sm text-text-muted max-w-md mx-auto">
          {t.successBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="req-name" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.yourName}
          </label>
          <input
            id="req-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="mt-2 w-full border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="req-email" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.emailLabel}
          </label>
          <input
            id="req-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            className="mt-2 w-full border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="req-company" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.companyLabel}
          </label>
          <input
            id="req-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={t.companyPlaceholder}
            className="mt-2 w-full border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="req-role" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
            {t.roleLabel}
          </label>
          <input
            id="req-role"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder={t.rolePlaceholder}
            className="mt-2 w-full border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="req-reason" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
          {t.reasonLabel}
        </label>
        <textarea
          id="req-reason"
          required
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder={t.reasonPlaceholder}
          className="mt-2 w-full resize-y border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
        />
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 text-xs font-medium text-red-400">
          <AlertCircle size={14} />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex items-center justify-between pt-2">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? (
            t.submitting
          ) : (
            <>
              {t.submit} <Send size={14} />
            </>
          )}
        </Button>
        <span className="font-mono text-[11px] text-text-faint">
          {t.reviewNotice}
        </span>
      </div>
    </form>
  );
}
