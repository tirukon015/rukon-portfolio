import { NextResponse } from "next/server";
import {
  verifyAdminSession,
  ADMIN_COOKIE_NAME,
  approveAccessRequest,
  reissueMagicLink,
  rejectAccessRequest,
  revokeAccessRequest,
} from "@/lib/access/service";
import { readCookie } from "@/lib/access/request-cookies";
import { MissingSecretError } from "@/lib/access/secrets";
import { StorageUnavailableError } from "@/lib/db/client";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private" };

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

/**
 * The only way to change a request's status besides the owner's emailed
 * decision link. It needs the admin session, which only the admin password
 * yields: a visitor has no route to approving their own request.
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isSameOrigin(request, "strict")) return crossOriginRefused();

  try {
    if (!(await verifyAdminSession(readCookie(request, ADMIN_COOKIE_NAME)))) {
      return json({ error: "Unauthorized. Admin session required." }, 401);
    }

    const { id } = await params;
    let body: Record<string, unknown> | null;
    try {
      body = (await request.json()) as Record<string, unknown> | null;
    } catch {
      return json({ error: "Invalid request body." }, 400);
    }
    const action = body?.action;

    if (action === "approve" || action === "reissue") {
      const result =
        action === "approve"
          ? await approveAccessRequest(id, Number(body?.expiresInDays) || 7)
          : await reissueMagicLink(id);
      if (!result) return json({ error: "Request not found, or not in a state that allows this." }, 404);
      // The link goes back to the owner once, so it can be passed on by hand
      // when email could not deliver it. It is stored nowhere readable.
      return json({ ok: true, request: result.request, magicLink: result.magicLink, emailed: result.emailed });
    }

    let updated = null;
    if (action === "reject") {
      updated = await rejectAccessRequest(id, typeof body?.reason === "string" ? body.reason : undefined);
    } else if (action === "revoke") {
      updated = await revokeAccessRequest(id);
    } else {
      return json({ error: "Invalid action." }, 400);
    }

    if (!updated) return json({ error: "Request not found, or not in a state that allows this." }, 404);
    return json({ ok: true, request: updated });
  } catch (err) {
    if (err instanceof MissingSecretError || err instanceof StorageUnavailableError) {
      console.error("Admin request action refused:", err.name);
      return json({ error: "Access approvals are not available on this deployment." }, 503);
    }
    console.error("Admin request action error:", err instanceof Error ? err.name : "error");
    return json({ error: "Failed to perform action." }, 500);
  }
}
