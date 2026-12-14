"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ASK_AI_PROMPT } from "@/lib/ask-ai";

/**
 * Copies the "ask your AI about me" question to the clipboard.
 *
 * The only interactive piece of the footer, so the only client component in
 * it. Dashed rather than solid, to read as an action beside a row of links.
 * If the clipboard is unavailable (an insecure context, a denied permission)
 * the label says so instead of claiming a copy that did not happen.
 */
export function CopyPromptButton({ labels }: { labels: { copy: string; copied: string; failed: string } }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(ASK_AI_PROMPT);
    } catch {
      next = "failed";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-dashed border-border-strong px-4 py-2 text-[13px] font-medium text-text-muted transition-colors duration-200 hover:border-accent hover:text-accent-strong"
    >
      {state === "copied" ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      <span aria-live="polite">
        {state === "copied" ? labels.copied : state === "failed" ? labels.failed : labels.copy}
      </span>
    </button>
  );
}
