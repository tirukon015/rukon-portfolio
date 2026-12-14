import { Container } from "@/components/ui/container";
import { isPageTranslated } from "@/lib/i18n/translation-status";
import { getI18n } from "@/lib/i18n/server";

/** Says, in the visitor's language, that this page's text is still in English. Nothing on a translated page. */
export async function TranslationNotice({ path }: { path: string }) {
  const { locale, t } = await getI18n();
  if (isPageTranslated(locale, path)) return null;
  return (
    <Container>
      <p className="mt-4 rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm text-text-muted">
        {t.errors.untranslatedNotice}
      </p>
    </Container>
  );
}
