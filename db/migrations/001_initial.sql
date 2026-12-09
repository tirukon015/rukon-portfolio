-- 001_initial: persistent storage for access requests, audit events, CV
-- requests, admin sessions, shared rate limits and the private CV document.
-- Forward-only. Every statement is safe to run on an empty database.

CREATE TABLE access_requests (
  id                 text PRIMARY KEY,
  name               text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 150),
  email              text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 250),
  company            text CHECK (company IS NULL OR char_length(company) <= 200),
  role               text CHECK (role IS NULL OR char_length(role) <= 200),
  reason             text NOT NULL CHECK (char_length(reason) BETWEEN 1 AND 2000),
  status             text NOT NULL DEFAULT 'pending'
                     CHECK (status IN ('pending', 'approved', 'rejected', 'revoked')),
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now(),
  approved_at        timestamptz,
  expires_at         timestamptz,
  decision_reason    text CHECK (decision_reason IS NULL OR char_length(decision_reason) <= 500),
  -- SHA-256 of the current magic link. The link itself is never stored, and
  -- the hash is cleared when the link is used, so a link works once.
  magic_token_hash   text,
  magic_consumed_at  timestamptz,
  -- Names the one live session. Cleared on sign-out or revocation, which
  -- makes every cookie issued for it worthless.
  session_nonce      text,
  CONSTRAINT approved_has_expiry CHECK (status <> 'approved' OR expires_at IS NOT NULL)
);

CREATE INDEX access_requests_created_idx ON access_requests (created_at DESC);
CREATE INDEX access_requests_email_idx ON access_requests (lower(email));
-- One open request per address: a second submission is not a second record.
CREATE UNIQUE INDEX access_requests_one_pending_per_email
  ON access_requests (lower(email)) WHERE status = 'pending';

CREATE TABLE access_audit_logs (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  request_id  text REFERENCES access_requests (id) ON DELETE SET NULL,
  action      text NOT NULL CHECK (action IN (
                'request_submitted', 'approved', 'rejected', 'revoked',
                'session_authenticated', 'session_revoked', 'link_reissued',
                'admin_signed_in', 'admin_signed_out', 'cv_document_replaced')),
  details     text CHECK (details IS NULL OR char_length(details) <= 1000),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX access_audit_logs_created_idx ON access_audit_logs (created_at DESC);
CREATE INDEX access_audit_logs_request_idx ON access_audit_logs (request_id);

CREATE TABLE cv_access_requests (
  id           uuid PRIMARY KEY,
  full_name    text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 200),
  email        text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 320),
  cv_version   text NOT NULL,
  source       text NOT NULL CHECK (source IN ('hero', 'about', 'contact', 'direct')),
  accessed_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX cv_access_requests_accessed_idx ON cv_access_requests (accessed_at DESC);

CREATE TABLE admin_sessions (
  -- SHA-256 of the session id in the cookie, so a database read does not
  -- yield a usable cookie.
  id_hash     text PRIMARY KEY,
  created_at  timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz NOT NULL
);

CREATE INDEX admin_sessions_expires_idx ON admin_sessions (expires_at);

-- Fixed-window counters shared by every server instance.
CREATE TABLE rate_limits (
  bucket        text NOT NULL,
  window_start  timestamptz NOT NULL,
  count         integer NOT NULL DEFAULT 1 CHECK (count > 0),
  PRIMARY KEY (bucket, window_start)
);

CREATE INDEX rate_limits_window_idx ON rate_limits (window_start);

-- The CV. A small file read rarely, by one route, after a signed grant.
CREATE TABLE private_documents (
  name          text PRIMARY KEY,
  content_type  text NOT NULL,
  bytes         bytea NOT NULL CHECK (octet_length(bytes) BETWEEN 1 AND 5242880),
  sha256        text NOT NULL,
  updated_at    timestamptz NOT NULL DEFAULT now()
);
