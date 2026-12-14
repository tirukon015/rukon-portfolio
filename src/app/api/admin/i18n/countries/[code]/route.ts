import { booleanField, changeSettings, countryField, localeField, requireSomething } from "@/lib/i18n/admin-api";
import { removeCountry, updateCountry } from "@/lib/i18n/config-store";

export const runtime = "nodejs";

type Context = { params: Promise<{ code: string }> };

/** Changes a rule's language, or switches the rule on or off. */
export async function PATCH(request: Request, { params }: Context) {
  return changeSettings(request, async (body) => {
    const patch = {
      ...("locale" in body ? { locale: localeField(body.locale) } : {}),
      ...("automatic" in body ? { automatic: booleanField(body.automatic, "automatic") } : {}),
    };
    requireSomething(patch);
    return updateCountry(countryField((await params).code), patch);
  });
}

/** Removes a rule. Visitors from that country then get the global fallback. */
export async function DELETE(request: Request, { params }: Context) {
  return changeSettings(request, async () => removeCountry(countryField((await params).code)));
}
