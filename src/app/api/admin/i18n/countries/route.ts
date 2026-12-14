import { booleanField, changeSettings, countryField, localeField } from "@/lib/i18n/admin-api";
import { addCountry } from "@/lib/i18n/config-store";

export const runtime = "nodejs";

/** Adds a country rule. A country can have one; a second is refused. */
export async function POST(request: Request) {
  return changeSettings(request, async (body) =>
    addCountry({
      code: countryField(body.code),
      locale: localeField(body.locale),
      automatic: booleanField(body.automatic, "automatic"),
    })
  );
}
