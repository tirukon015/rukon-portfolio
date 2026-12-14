import { booleanField, changeSettings, localeField } from "@/lib/i18n/admin-api";
import { I18nSettingsError, setLanguageEnabled } from "@/lib/i18n/config-store";
import { translationStatus } from "@/lib/i18n/translation-status";

export const runtime = "nodejs";

/**
 * Switches a language on or off. Off removes it from the site and deletes no
 * translation. On is refused until its translation is complete enough to
 * publish, so a half-translated language cannot go live by a click.
 */
export async function PATCH(request: Request, { params }: { params: Promise<{ locale: string }> }) {
  return changeSettings(request, async (body) => {
    const locale = localeField((await params).locale);
    const enabled = booleanField(body.enabled, "enabled");
    if (enabled) {
      const { ready, missing } = translationStatus(locale);
      if (!ready) {
        throw new I18nSettingsError(409, `The translation is not complete, so this language cannot be enabled yet. Missing: ${missing.join(", ")}.`);
      }
    }
    return setLanguageEnabled(locale, enabled);
  });
}
