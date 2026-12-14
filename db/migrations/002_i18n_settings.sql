-- 002_i18n_settings: which languages are on, which country gets which
-- language, the global fallback, and a history of changes. Written by
-- /admin/language-settings, read through src/lib/i18n/config-store.ts.
-- Forward-only, and independent of every table in 001.
--
-- Language and country names are not stored: they come from the code, so a
-- name can never disagree with its code. No visitor data is stored here.

CREATE TABLE supported_languages (
  locale      text PRIMARY KEY CHECK (locale ~ '^[a-z]{2}$'),
  enabled     boolean NOT NULL DEFAULT false,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT english_is_always_enabled CHECK (locale <> 'en' OR enabled)
);

-- One row, ever.
CREATE TABLE i18n_settings (
  id                 smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  country_detection  boolean NOT NULL DEFAULT true,
  fallback_locale    text NOT NULL REFERENCES supported_languages (locale),
  updated_at         timestamptz NOT NULL DEFAULT now()
);

-- The primary key is what makes a second rule for one country impossible.
CREATE TABLE country_language_mappings (
  country_code  char(2) PRIMARY KEY CHECK (country_code ~ '^[A-Z]{2}$'),
  locale        text NOT NULL REFERENCES supported_languages (locale),
  automatic     boolean NOT NULL DEFAULT false,
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE i18n_audit_logs (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  action        text NOT NULL CHECK (action IN (
                  'settings_updated', 'language_updated', 'country_created',
                  'country_updated', 'country_deleted', 'defaults_restored')),
  target        text NOT NULL CHECK (char_length(target) BETWEEN 1 AND 64),
  before_state  jsonb,
  after_state   jsonb,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX i18n_audit_logs_created_idx ON i18n_audit_logs (created_at DESC);

-- The default: Germany gets German, everywhere else gets English. German,
-- Malay and Bangla start disabled because they have no translation yet.
INSERT INTO supported_languages (locale, enabled) VALUES
  ('en', true), ('de', false), ('ms', false), ('bn', false);

INSERT INTO i18n_settings (id, country_detection, fallback_locale) VALUES (1, true, 'en');

INSERT INTO country_language_mappings (country_code, locale, automatic) VALUES
  ('BD', 'en', false), ('DE', 'de', true), ('MY', 'en', false);
