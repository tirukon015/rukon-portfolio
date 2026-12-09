import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  verifyAccessSession,
  verifyAdminSession,
} from "@/lib/access/service";

/**
 * Checks whether the incoming Server Component request is from an
 * authorized visitor who has an approved, active access grant.
 */
export async function isAuthorizedSession(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return false;
    return await verifyAccessSession(token);
  } catch {
    // During build time SSG or static generation where cookies() throws or is absent,
    // safely return false so only public anonymized data is pre-rendered.
    return false;
  }
}

/**
 * Checks whether the incoming request carries a valid admin session, i.e. it
 * is the site owner's own browser. Used to keep those visits out of analytics.
 */
export async function isAdminSession(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    return await verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
  } catch {
    // Same build-time fallback as above: no request, so no admin.
    return false;
  }
}
