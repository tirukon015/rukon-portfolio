import { NextResponse } from "next/server";
import { isDocumentAvailable } from "@/lib/cv-access/document";
import { readCookie } from "@/lib/access/request-cookies";
import { grantCookie, verifyGrantToken } from "@/lib/cv-access/grant";
import { loadProtectedContact } from "@/lib/cv-access/protected-contact";

export const runtime = "nodejs";

const NO_STORE = { "Cache-Control": "no-store, private", "X-Robots-Tag": "noindex, nofollow" };

/**
 * The only route that can produce the gated contact details.
 *
 * Same gate as the document route: a signed cookie this server issued. The
 * values are never rendered into the page, so the locked state has nothing in
 * it to un-blur, and a visitor who has not submitted the form receives a 401
 * with no contact data attached.
 */
export async function GET(request: Request) {
  const token = readCookie(request, grantCookie.name);

  if (!verifyGrantToken(token)) {
    return NextResponse.json(
      { error: "Access has not been granted, or the grant has expired." },
      { status: 401, headers: NO_STORE }
    );
  }

  const { contact } = loadProtectedContact();
  const documentAvailable = await isDocumentAvailable();
  return NextResponse.json({ ok: true, contact, documentAvailable }, { headers: NO_STORE });
}
