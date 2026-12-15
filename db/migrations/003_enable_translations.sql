-- German, Malay and Bangla are translated (December 2026). Switch them on, as
-- the code's defaults do (src/lib/i18n/config.ts, DEFAULT_CONFIG). A language
-- whose translation is incomplete still does not publish: published means
-- enabled AND translated. The owner can switch any of them off again at
-- /admin/language-settings.
UPDATE supported_languages SET enabled = true WHERE locale IN ('de', 'ms', 'bn');
