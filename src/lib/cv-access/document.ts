import "server-only";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getDb, requireDb } from "@/lib/db/client";

/**
 * Where the protected document comes from.
 *
 * The CV is not in this repository. The repository is public, so a committed
 * PDF is a published PDF whichever directory it sits in, and no access gate on
 * the website can change that.
 *
 * Sources, in order:
 *
 *   1. The database (`private_documents`, name `cv`). This is the production
 *      path. The owner uploads the file from the admin dashboard; it is read
 *      by one route, after a signed grant, and has no URL of its own.
 *   2. Private storage over HTTPS (`CV_DOCUMENT_URL`, optionally with
 *      `CV_DOCUMENT_TOKEN`), for a deployment that keeps the file elsewhere.
 *      The URL is read server-side only and never sent to a browser.
 *   3. A local file under `private/cv/`, outside production only. That
 *      directory is git-ignored: the file is on a developer's disk and in no
 *      commit, and it is not part of a deployment.
 *
 * With none of them the route answers 503, which is the honest failure.
 */

const DOCUMENT_NAME = "cv";
/** Under the 4.5 MB request limit of a Vercel function. */
export const CV_MAX_BYTES = 4 * 1024 * 1024;

export type CVDocument =
  | { ok: true; bytes: Uint8Array; contentType: string }
  | { ok: false; reason: "not-configured" | "fetch-failed" };

export type CVDocumentInfo = { size: number; sha256: string; updatedAt: string };

export function isPdf(bytes: Uint8Array): boolean {
  return bytes.byteLength >= 5 && Buffer.from(bytes.subarray(0, 5)).toString("latin1") === "%PDF-";
}

async function loadFromDatabase(): Promise<CVDocument | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const { rows } = await db.query<{ bytes: Buffer; content_type: string }>(
      "SELECT bytes, content_type FROM private_documents WHERE name = $1",
      [DOCUMENT_NAME]
    );
    if (!rows[0]) return null;
    return { ok: true, bytes: new Uint8Array(rows[0].bytes), contentType: rows[0].content_type };
  } catch (error) {
    console.error("[cv] database read failed:", error instanceof Error ? error.name : "error");
    return { ok: false, reason: "fetch-failed" };
  }
}

async function loadFromPrivateStorage(url: string): Promise<CVDocument> {
  const token = process.env.CV_DOCUMENT_TOKEN?.trim();
  try {
    const res = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[cv] private storage responded ${res.status}.`);
      return { ok: false, reason: "fetch-failed" };
    }
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (!isPdf(bytes)) {
      console.error("[cv] private storage returned something that is not a PDF.");
      return { ok: false, reason: "fetch-failed" };
    }
    return { ok: true, bytes, contentType: "application/pdf" };
  } catch (error) {
    console.error("[cv] private storage fetch failed:", error instanceof Error ? error.name : "error");
    return { ok: false, reason: "fetch-failed" };
  }
}

async function loadFromLocalFile(): Promise<CVDocument> {
  if (process.env.NODE_ENV === "production") return { ok: false, reason: "not-configured" };
  const localPath = path.join(process.cwd(), "private", "cv", "Touhidul-Islam-Rukon-CV.pdf");
  try {
    const bytes = new Uint8Array(await readFile(/*turbopackIgnore: true*/ localPath));
    if (!isPdf(bytes)) return { ok: false, reason: "fetch-failed" };
    return { ok: true, bytes, contentType: "application/pdf" };
  } catch {
    return { ok: false, reason: "not-configured" };
  }
}

export async function loadCVDocument(): Promise<CVDocument> {
  const stored = await loadFromDatabase();
  if (stored) return stored;

  const url = process.env.CV_DOCUMENT_URL?.trim();
  if (url) return loadFromPrivateStorage(url);
  return loadFromLocalFile();
}

/** What is stored, without reading the file. Null when nothing is. */
export async function getStoredCVInfo(): Promise<CVDocumentInfo | null> {
  const db = getDb();
  if (!db) return null;
  const { rows } = await db.query<{ size: number; sha256: string; updated_at: Date }>(
    "SELECT octet_length(bytes) AS size, sha256, updated_at FROM private_documents WHERE name = $1",
    [DOCUMENT_NAME]
  );
  return rows[0]
    ? { size: Number(rows[0].size), sha256: rows[0].sha256, updatedAt: rows[0].updated_at.toISOString() }
    : null;
}

/** True when a visitor with a grant would get a document. */
export async function isDocumentAvailable(): Promise<boolean> {
  try {
    if (await getStoredCVInfo()) return true;
  } catch {
    return false;
  }
  if (process.env.CV_DOCUMENT_URL?.trim()) return true;
  return (await loadFromLocalFile()).ok;
}

export type SaveCVResult = { ok: true; info: CVDocumentInfo } | { ok: false; reason: "not-a-pdf" | "too-large" | "empty" };

/** Stores or replaces the CV. The caller has already established who is asking. */
export async function saveCVDocument(bytes: Uint8Array): Promise<SaveCVResult> {
  if (bytes.byteLength === 0) return { ok: false, reason: "empty" };
  if (bytes.byteLength > CV_MAX_BYTES) return { ok: false, reason: "too-large" };
  if (!isPdf(bytes)) return { ok: false, reason: "not-a-pdf" };

  const db = requireDb();
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const info = await db.transaction(async (tx) => {
    const { rows } = await tx.query<{ updated_at: Date }>(
      `INSERT INTO private_documents (name, content_type, bytes, sha256)
       VALUES ($1, 'application/pdf', $2, $3)
       ON CONFLICT (name) DO UPDATE
         SET content_type = EXCLUDED.content_type, bytes = EXCLUDED.bytes,
             sha256 = EXCLUDED.sha256, updated_at = now()
       RETURNING updated_at`,
      [DOCUMENT_NAME, Buffer.from(bytes), sha256]
    );
    await tx.query("INSERT INTO access_audit_logs (action, details) VALUES ('cv_document_replaced', $1)", [
      `CV document stored (${bytes.byteLength} bytes)`,
    ]);
    return { size: bytes.byteLength, sha256, updatedAt: rows[0].updated_at.toISOString() };
  });
  return { ok: true, info };
}
