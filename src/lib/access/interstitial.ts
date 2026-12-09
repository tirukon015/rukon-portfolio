import { escapeHtml } from "@/lib/email";

/**
 * The small standalone pages shown when a link from an email is opened.
 *
 * A link in an email is fetched by things that are not the reader: mail
 * scanners, link previewers, a browser prefetch. So opening one never changes
 * anything. It shows a page with a button, and the button is what acts.
 *
 * Self-contained on purpose: no script and no external resource, because the
 * address of the page contains a token. The referrer policy is `same-origin`:
 * the address is never sent to another site. It is not `no-referrer`, because
 * that also makes the browser send `Origin: null` with the form on this page,
 * and the cross-site check on the POST would then refuse the page's own button.
 */
export function interstitialPage(options: {
  title: string;
  heading: string;
  /** Trusted HTML. Escape anything that came from a visitor before passing it in. */
  bodyHtml: string;
  form?: { action: string; fields: Record<string, string>; submitLabel: string; danger?: boolean };
  link?: { href: string; label: string };
  status?: number;
}): Response {
  const form = options.form
    ? `<form method="post" action="${escapeHtml(options.form.action)}">${Object.entries(options.form.fields)
        .map(([name, value]) => `<input type="hidden" name="${escapeHtml(name)}" value="${escapeHtml(value)}">`)
        .join("")}<button type="submit" class="btn ${options.form.danger ? "danger" : "primary"}">${escapeHtml(
        options.form.submitLabel
      )}</button></form>`
    : "";
  const link = options.link
    ? `<p><a class="btn" href="${escapeHtml(options.link.href)}">${escapeHtml(options.link.label)}</a></p>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(options.title)} | rukon.dev</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#05070a;color:#edf1f4;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px}
.card{max-width:480px;width:100%;background:#0b0f14;border:1px solid rgba(233,240,244,.14);border-radius:16px;padding:32px;box-sizing:border-box}
h1{font-size:20px;margin:0 0 12px}
p{color:#a9b3bd;font-size:14px;line-height:1.6;margin:0 0 12px}
strong{color:#edf1f4}
.btn{display:inline-block;margin-top:12px;padding:10px 20px;font:inherit;font-size:14px;font-weight:600;border-radius:9999px;text-decoration:none;background:#10151c;border:1px solid rgba(233,240,244,.2);color:#edf1f4;cursor:pointer}
.btn.primary{background:#edf1f4;color:#05070a;border-color:#edf1f4}
.btn.danger{background:#b3261e;color:#fff;border-color:#b3261e}
.btn:focus-visible{outline:2px solid #4fb2e0;outline-offset:3px}
</style>
</head>
<body><main class="card"><h1>${escapeHtml(options.heading)}</h1>${options.bodyHtml}${form}${link}</main></body>
</html>`;

  return new Response(html, {
    status: options.status ?? 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, private",
      "Referrer-Policy": "same-origin",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
