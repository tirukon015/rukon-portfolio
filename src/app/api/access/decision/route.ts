import {
  approveAccessRequest,
  getAccessRequest,
  rejectAccessRequest,
  verifyDecisionToken,
} from "@/lib/access/service";
import { interstitialPage } from "@/lib/access/interstitial";
import { MissingSecretError } from "@/lib/access/secrets";
import { StorageUnavailableError } from "@/lib/db/client";
import { escapeHtml } from "@/lib/email";
import { clientAddress, hitRateLimit, tooManyRequests } from "@/lib/rate-limit";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

/**
 * The approve and reject links in the owner's notification email.
 *
 * GET shows the request and a button. POST, from that button, decides. A mail
 * scanner that follows the link therefore approves nothing.
 *
 * The token is an HMAC over the request id with ACCESS_SECRET, and it is sent
 * only to the owner's own address. The person who made the request never
 * sees it, so they cannot use this route on their own request.
 */

type Action = "approve" | "reject";

function refused(heading: string, body: string, status: number) {
  return interstitialPage({ title: heading, heading, bodyHtml: `<p>${body}</p>`, status });
}

async function authorise(request: Request, id: string | null, action: string | null, token: string | null) {
  const limit = await hitRateLimit("decision", clientAddress(request));
  if (!limit.allowed) return { error: tooManyRequests(limit.retryAfterSeconds) };

  if (!id || !token || (action !== "approve" && action !== "reject")) {
    return { error: refused("Link not valid", "This link is incomplete.", 400) };
  }
  if (!verifyDecisionToken(id, token)) {
    return { error: refused("Link not valid", "This link is not valid.", 403) };
  }
  return { id, action: action as Action, token };
}

function unavailable() {
  return refused("Not available", "Access decisions are not available on this deployment.", 503);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const checked = await authorise(
    request,
    url.searchParams.get("id"),
    url.searchParams.get("action"),
    url.searchParams.get("token")
  );
  if ("error" in checked) return checked.error as Response;

  try {
    const target = await getAccessRequest(checked.id);
    if (!target) return refused("Request not found", "There is no request with this reference.", 404);

    const who = `<p>Request from <strong>${escapeHtml(target.name)}</strong> (${escapeHtml(target.email)}).</p>`;
    if (target.status !== "pending") {
      return interstitialPage({
        title: "Already decided",
        heading: "Already decided",
        bodyHtml: `${who}<p>This request is already <strong>${escapeHtml(target.status)}</strong>. To change it, use the admin dashboard.</p>`,
        link: { href: "/admin/access-requests", label: "Open the admin dashboard" },
      });
    }

    const approving = checked.action === "approve";
    return interstitialPage({
      title: approving ? "Approve access" : "Reject request",
      heading: approving ? "Approve this request?" : "Reject this request?",
      bodyHtml: `${who}<p><strong>Reason given:</strong> ${escapeHtml(target.reason)}</p><p>${
        approving ? "Approving gives 7 days of access and issues a single-use link." : "Rejecting records the decision. No email is sent to the requester."
      }</p>`,
      form: {
        action: "/api/access/decision",
        fields: { id: checked.id, action: checked.action, token: checked.token },
        submitLabel: approving ? "Approve for 7 days" : "Reject",
        danger: !approving,
      },
    });
  } catch (err) {
    if (err instanceof StorageUnavailableError) return unavailable();
    throw err;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request, "lenient")) return crossOriginRefused();

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return refused("Link not valid", "This request could not be read.", 400);
  }
  const field = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value : null;
  };

  const checked = await authorise(request, field("id"), field("action"), field("token"));
  if ("error" in checked) return checked.error as Response;

  try {
    const target = await getAccessRequest(checked.id);
    if (!target) return refused("Request not found", "There is no request with this reference.", 404);
    // The emailed link decides a request once. Changing a decision afterwards
    // is the dashboard's job, behind the admin password.
    if (target.status !== "pending") {
      return refused("Already decided", `This request is already ${escapeHtml(target.status)}.`, 409);
    }

    const who = `<p>Request from <strong>${escapeHtml(target.name)}</strong> (${escapeHtml(target.email)}).</p>`;
    const dashboard = { href: "/admin/access-requests", label: "Open the admin dashboard" };

    if (checked.action === "approve") {
      const result = await approveAccessRequest(checked.id, 7);
      if (!result) return refused("Request not found", "There is no request with this reference.", 404);
      return interstitialPage({
        title: "Approved",
        heading: "Approved for 7 days",
        bodyHtml: `${who}<p>${
          result.emailed
            ? "A single-use link was emailed to the requester."
            : "Email to visitors is not configured, so no link was sent. Copy this single-use link and send it yourself:"
        }</p>${result.emailed ? "" : `<p style="word-break:break-all;font-family:monospace;font-size:12px;color:#edf1f4">${escapeHtml(result.magicLink)}</p>`}`,
        link: dashboard,
      });
    }

    const rejected = await rejectAccessRequest(checked.id, "Rejected from the notification email");
    if (!rejected) return refused("Already decided", "This request was decided a moment ago.", 409);
    return interstitialPage({ title: "Rejected", heading: "Rejected", bodyHtml: who, link: dashboard });
  } catch (err) {
    if (err instanceof MissingSecretError || err instanceof StorageUnavailableError) return unavailable();
    throw err;
  }
}
