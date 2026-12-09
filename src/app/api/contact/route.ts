import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { escapeHtml, isEmailConfigured, sendEmail } from "@/lib/email";
import { clientAddress, hitRateLimit, tooManyRequests } from "@/lib/rate-limit";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private" };

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request, "lenient")) return crossOriginRefused();

  let body: Record<string, unknown> | null;
  try {
    body = (await request.json()) as Record<string, unknown> | null;
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
  const name = text(body?.name);
  const email = text(body?.email);
  const subject = text(body?.subject);
  const message = text(body?.message);

  // The form has a field no person can see. A script that fills every input
  // fills it too, and is told the message was sent so it has nothing to learn.
  if (text(body?.website)) return json({ ok: true });

  if (!name || !email || !subject || !message) {
    return json({ error: "All fields are required." }, 400);
  }
  if (!isValidEmail(email)) {
    return json({ error: "Enter a valid email address." }, 400);
  }
  if (message.length > 5000) {
    return json({ error: "Message is too long." }, 400);
  }
  // `subject` goes into an email header and `name` into the body, so both are
  // capped at a length no genuine submission reaches.
  if (name.length > 200 || email.length > 320 || subject.length > 200) {
    return json({ error: "One of those fields is too long." }, 400);
  }
  // A newline in a header field is never legitimate.
  if (/[\r\n]/.test(subject) || /[\r\n]/.test(email) || /[\r\n]/.test(name)) {
    return json({ error: "Invalid characters in a field." }, 400);
  }

  if (!isEmailConfigured()) {
    // Real failure, not a fake success, surfaced honestly to the caller.
    console.error("Contact form submitted but RESEND_API_KEY is not configured.");
    return json({ error: "Message delivery isn't configured yet. Please email me directly instead." }, 503);
  }

  // Counted only for submissions that would actually send something.
  const limit = await hitRateLimit("contact", clientAddress(request));
  if (!limit.allowed) {
    return tooManyRequests(limit.retryAfterSeconds, "Too many messages. Please try again later, or email me directly.");
  }
  // A double click or a retry of the same message is one message.
  const duplicate = await hitRateLimit("contactDuplicate", `${email.toLowerCase()}\n${subject}\n${message}`);
  if (!duplicate.allowed) return json({ ok: true });

  const result = await sendEmail({
    to: site.email,
    fromName: "Portfolio Contact",
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    html: `<p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
  });

  if (!result.ok) {
    return json({ error: "Message failed to send. Please try again, or email me directly." }, 502);
  }
  return json({ ok: true });
}
