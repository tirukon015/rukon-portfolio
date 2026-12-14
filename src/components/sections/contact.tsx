"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { useLocaleContext } from "@/components/locale-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { site } from "@/content/site";
import type { UiDictionary } from "@/content/locales/en/ui";
import { apiMessage } from "@/lib/i18n/api-message";

type Status = "idle" | "sending" | "success" | "error";

/**
 * The closing section.
 *
 * A single question as the headline, the email address as the primary route,
 * and the form beside it for anyone who prefers one. The form still posts to
 * `/api/contact`; nothing about delivery changed here.
 */
export function Contact({ t }: { t: UiDictionary["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const i18n = useLocaleContext();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Checked here so a slip is caught without a round trip. The server
    // checks the same things again and is the one that counts.
    const value = (key: string) => String(data[key] ?? "").trim();
    if (!value("name") || !value("email") || !value("subject") || !value("message")) {
      setStatus("error");
      setErrorMessage(t.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) {
      setStatus("error");
      setErrorMessage(t.errInvalidEmail);
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(apiMessage(i18n, res.status, json.error) ?? t.errGeneric);
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(t.errNetwork);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.eyebrow}</span>
            <h2 id="contact-heading" className="mt-4 max-w-[16ch] text-display-sm font-semibold text-text text-balance">
              {t.heading}
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-text-muted sm:text-lg">
              {t.description}
            </p>

            <a
              href={site.emailHref}
              className="mt-8 inline-block text-xl font-medium tracking-tight text-text underline decoration-border-strong underline-offset-[8px] transition-colors hover:text-accent-strong hover:decoration-accent sm:text-2xl"
            >
              {site.email}
            </a>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <Link
                  href={`${site.cvHref}?from=contact`}
                  className="inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text"
                >
                  {t.resume}
                </Link>
              </li>
            </ul>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5 lg:pt-2">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
              {t.orSendNote}
            </p>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field label={t.name} name="name" type="text" autoComplete="name" required />
                <Field label={t.email} name="email" type="email" autoComplete="email" required />
              </div>
              <Field label={t.subject} name="subject" type="text" required />
              {/* Not for people: hidden from sight, from assistive technology and
                  from the tab order. A script that fills it is ignored. */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">{t.honeypot}</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
                  {t.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  maxLength={5000}
                  className="mt-2 w-full resize-y border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? (
                    t.sending
                  ) : (
                    <>
                      {t.sendMessage} <Send size={15} />
                    </>
                  )}
                </Button>
                <div role="status" aria-live="polite" className="text-sm">
                  {status === "success" ? (
                    <p className="text-accent-strong">{t.success}</p>
                  ) : null}
                  {status === "error" ? <p className="text-text">{errorMessage}</p> : null}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block font-mono text-[11px] uppercase tracking-[0.16em] text-text-faint">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 w-full border-b border-border-strong bg-transparent px-0 py-2.5 text-base text-text outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}
