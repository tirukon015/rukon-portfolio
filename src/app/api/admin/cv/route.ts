import { NextResponse } from "next/server";
import { readCookie } from "@/lib/access/request-cookies";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/access/service";
import { CV_MAX_BYTES, getStoredCVInfo, saveCVDocument } from "@/lib/cv-access/document";
import { StorageUnavailableError, isDatabaseConfigured } from "@/lib/db/client";
import { crossOriginRefused, isSameOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private" };

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE });
}

function isAdmin(request: Request): Promise<boolean> {
  return verifyAdminSession(readCookie(request, ADMIN_COOKIE_NAME));
}

/** What is stored: size, checksum and date. Never the file. */
export async function GET(request: Request) {
  if (!(await isAdmin(request))) return json({ error: "Unauthorized. Admin session required." }, 401);
  if (!isDatabaseConfigured()) return json({ ok: true, configured: false, document: null });
  try {
    return json({ ok: true, configured: true, document: await getStoredCVInfo() });
  } catch {
    return json({ error: "Storage is not reachable." }, 503);
  }
}

/**
 * Stores or replaces the CV. The body is the PDF itself.
 *
 * This is how the document gets into private storage: it is never committed
 * and never part of a deployment.
 */
export async function PUT(request: Request) {
  if (!isSameOrigin(request, "strict")) return crossOriginRefused();
  if (!(await isAdmin(request))) return json({ error: "Unauthorized. Admin session required." }, 401);

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > CV_MAX_BYTES) return json({ error: "The file is larger than 4 MB." }, 413);

  let bytes: Uint8Array;
  try {
    bytes = new Uint8Array(await request.arrayBuffer());
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  try {
    const result = await saveCVDocument(bytes);
    if (!result.ok) {
      const message =
        result.reason === "too-large"
          ? "The file is larger than 4 MB."
          : result.reason === "empty"
            ? "The file is empty."
            : "That file is not a PDF.";
      return json({ error: message }, result.reason === "too-large" ? 413 : 400);
    }
    return json({ ok: true, document: result.info });
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return json({ error: "No database is configured, so there is nowhere to store the file." }, 503);
    }
    console.error("CV upload failed:", err instanceof Error ? err.name : "error");
    return json({ error: "The file could not be stored." }, 500);
  }
}
