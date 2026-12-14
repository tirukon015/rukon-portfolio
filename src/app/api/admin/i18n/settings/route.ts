import { booleanField, changeSettings, localeField, requireSomething } from "@/lib/i18n/admin-api";
import { updateSettings } from "@/lib/i18n/config-store";

export const runtime = "nodejs";

/** The global fallback language, and the switch over all country rules. */
export async function PUT(request: Request) {
  return changeSettings(request, async (body) => {
    const patch = {
      ...("fallback" in body ? { fallback: localeField(body.fallback) } : {}),
      ...("countryDetection" in body ? { countryDetection: booleanField(body.countryDetection, "countryDetection") } : {}),
    };
    requireSomething(patch);
    return updateSettings(patch);
  });
}
