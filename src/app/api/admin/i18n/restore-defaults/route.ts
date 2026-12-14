import { changeSettings } from "@/lib/i18n/admin-api";
import { restoreDefaults } from "@/lib/i18n/config-store";

export const runtime = "nodejs";

/** Germany gets German, everywhere else English. Enabled languages stay as they are. */
export async function POST(request: Request) {
  return changeSettings(request, () => restoreDefaults());
}
