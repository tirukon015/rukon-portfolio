import "server-only";
import { createHash, randomBytes } from "node:crypto";

/**
 * The one place authentication secrets are read.
 *
 * Nothing here has a hard-coded fallback. A secret is either configured in the
 * environment or it is absent, and absent means the feature that needs it is
 * closed: sessions cannot be minted, and no existing token verifies.
 *
 * Values are read on every call, never at module load, so a build does not
 * need them and a test can change them. Values are never logged, returned in
 * an error, or compared here; only the variable name is ever mentioned.
 */

export type SecretName =
  | "ACCESS_SECRET"
  | "ADMIN_SECRET"
  | "ADMIN_PASSWORD"
  | "CV_ACCESS_SECRET";

/** Shortest value accepted for each secret. */
export const SECRET_MIN_LENGTH: Record<SecretName, number> = {
  // HMAC-SHA256 keys: 32 characters or more (openssl rand -hex 32 gives 64).
  ACCESS_SECRET: 32,
  ADMIN_SECRET: 32,
  // Typed by a person, so shorter, but long enough to resist online guessing.
  ADMIN_PASSWORD: 12,
  // Documented minimum since the CV gate was built; kept so a working
  // deployment is not locked out by this change.
  CV_ACCESS_SECRET: 16,
};

/**
 * SHA-256 of the values this repository used to fall back to. They are public
 * (the repository and its history are public), so setting a variable to one of
 * them is the same as leaving it unset. Stored as hashes so the values are not
 * written into the source a second time.
 */
const RETIRED_VALUE_HASHES = new Set([
  "3ee2e0ed00052b4d4873f6a89358ad34a908ca81b0b4e71b7b94d2293d0c0f12",
  "7a6a4ebf400a185a6d6071ad0513feab6b641800bd8ca25623ca96c5cd9e0fb7",
  "a4be17aa1adb63029104c196cc6237042263d11851f700216f084fec163ac6d4",
  "6fcbff5dee0ef314defea49af795f293ee8e214ace10bb3a299f067aed057879",
]);

/** Signing keys that may be generated per process outside production. */
const DEV_GENERATED: ReadonlySet<SecretName> = new Set([
  "ACCESS_SECRET",
  "ADMIN_SECRET",
  "CV_ACCESS_SECRET",
]);

/** Thrown when a secret is needed to create something and is not usable. */
export class MissingSecretError extends Error {
  readonly variable: SecretName;

  constructor(variable: SecretName) {
    // The name only. The value, even a rejected one, never enters a message.
    super(`${variable} is not configured.`);
    this.name = "MissingSecretError";
    this.variable = variable;
  }
}

type SecretState = {
  devSecrets: Partial<Record<SecretName, string>>;
  warned: Set<string>;
};

// Route handlers can be bundled separately, so module scope is not guaranteed
// to be shared between them. The process-wide object is.
const globalStore = globalThis as typeof globalThis & { __portfolioSecrets?: SecretState };
const state: SecretState = (globalStore.__portfolioSecrets ??= {
  devSecrets: {},
  warned: new Set(),
});

function warnOnce(key: string, message: string) {
  if (state.warned.has(key)) return;
  state.warned.add(key);
  console.error(`[auth-config] ${message}`);
}

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

/** Why a configured value is not accepted, or null when it is. */
function rejectionReason(name: SecretName, value: string | undefined): string | null {
  if (!value || !value.trim()) return "is not set";
  if (value.length < SECRET_MIN_LENGTH[name]) {
    return `is shorter than ${SECRET_MIN_LENGTH[name]} characters`;
  }
  if (RETIRED_VALUE_HASHES.has(createHash("sha256").update(value).digest("hex"))) {
    return "is set to a retired default that is public";
  }
  return null;
}

/**
 * The secret, or null when it is not usable.
 *
 * Production: null unless the variable is set, long enough and not a retired
 * default. Development and tests: a signing key that is unset is replaced by a
 * random one that lives as long as the process, so the flows work with no
 * setup and nothing guessable is ever used. The admin password is never
 * generated: admin sign-in needs it configured everywhere.
 */
export function getSecret(name: SecretName): string | null {
  const value = process.env[name];
  const reason = rejectionReason(name, value);
  if (!reason) return value as string;

  if (!isProduction() && DEV_GENERATED.has(name) && (!value || !value.trim())) {
    return (state.devSecrets[name] ??= randomBytes(32).toString("hex"));
  }

  warnOnce(`${name}:${reason}`, `${name} ${reason}; the feature that depends on it is disabled.`);
  return null;
}

/** The secret, or a MissingSecretError naming the variable. */
export function requireSecret(name: SecretName): string {
  const secret = getSecret(name);
  if (!secret) throw new MissingSecretError(name);
  return secret;
}

export function isSecretConfigured(name: SecretName): boolean {
  return getSecret(name) !== null;
}
