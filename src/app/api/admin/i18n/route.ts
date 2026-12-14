import { readSettings } from "@/lib/i18n/admin-api";

export const runtime = "nodejs";

/** Language settings, translation progress and recent changes. Admin only. */
export async function GET(request: Request) {
  return readSettings(request);
}
