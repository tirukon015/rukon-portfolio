"use client";

import { useEffect } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useLocaleContext } from "@/components/locale-provider";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { site } from "@/content/site";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { errors: t } = useLocaleContext();

  useEffect(() => {
    // Log error internally without exposing details to user interface
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="pt-6 pb-24 sm:pb-32">
      <Container className="max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.errorEyebrow}</span>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
          {t.errorHeading}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted">
          {t.errorBody}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-text px-4 py-2 text-xs font-semibold text-bg transition-colors hover:bg-accent-strong hover:text-white black:hover:text-black"
          >
            <RotateCcw size={14} /> {t.tryAgain}
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent-strong"
          >
            {t.home} <ArrowRight size={14} />
          </Link>
          <Link
            href={site.workHref}
            className="inline-flex items-center gap-1.5 text-sm text-text transition-colors hover:text-accent-strong"
          >
            {t.work} <ArrowRight size={14} />
          </Link>
        </div>
      </Container>
    </div>
  );
}
