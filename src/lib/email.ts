import "server-only";

/**
 * Outgoing email, through Resend.
 *
 * Two variables, both optional:
 *   RESEND_API_KEY  without it nothing is sent, and `sendEmail` says so.
 *   EMAIL_FROM      the sender, for example `Rukon <hello@rukon.dev>`. It must
 *                   be on a domain verified in Resend. Without it the Resend
 *                   test sender is used, which delivers only to the address
 *                   that owns the Resend account: enough for mail to the site
 *                   owner, not for mail to a visitor.
 */

const TEST_SENDER = "onboarding@resend.dev";

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

/** True when mail can reach someone other than the account owner. */
export function canEmailVisitors(): boolean {
  return isEmailConfigured() && Boolean(process.env.EMAIL_FROM?.trim());
}

export type SendEmailResult = { ok: true } | { ok: false; reason: "not-configured" | "rejected" | "failed" };

export async function sendEmail(message: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
  fromName?: string;
}): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, reason: "not-configured" };

  const configuredFrom = process.env.EMAIL_FROM?.trim();
  const from = configuredFrom || `${message.fromName ?? "Portfolio"} <${TEST_SENDER}>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [message.to],
        // A header value never carries a line break.
        subject: message.subject.replace(/[\r\n]+/g, " ").slice(0, 250),
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // The status only. The body can echo the recipient.
      console.error("[email] provider answered", res.status);
      return { ok: false, reason: "rejected" };
    }
    return { ok: true };
  } catch (error) {
    console.error("[email] send failed:", error instanceof Error ? error.name : "error");
    return { ok: false, reason: "failed" };
  }
}

/** Visitor-supplied text goes into HTML email, so it is escaped first. */
export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]!
  );
}
