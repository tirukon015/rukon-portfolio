import "server-only";
import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db/client";
import type { CVAccessRecord, CVAccessRequest, CVAccessResult, CVAccessService } from "./types";

/**
 * Records who asked for the CV, in PostgreSQL.
 *
 * Recording is the point of the gate, but it is not what authorises the
 * download: the signed grant does. So a database fault is logged and the
 * visitor still gets the document, the same as when no database is configured.
 * What goes to the server log in that case carries no name and no address.
 */
class PostgresCVAccessService implements CVAccessService {
  async requestCVAccess(request: CVAccessRequest): Promise<CVAccessResult> {
    const record: CVAccessRecord = {
      id: randomUUID(),
      fullName: request.fullName,
      email: request.email,
      accessedAt: new Date().toISOString(),
      cvVersion: request.cvVersion,
      source: request.source,
    };

    const db = getDb();
    if (!db) {
      console.info("[cv-access] granted, not recorded (no database)", JSON.stringify({ id: record.id, source: record.source }));
      return { ok: true, record };
    }
    try {
      await db.query(
        `INSERT INTO cv_access_requests (id, full_name, email, cv_version, source, accessed_at)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [record.id, record.fullName, record.email.toLowerCase(), record.cvVersion, record.source, record.accessedAt]
      );
    } catch (error) {
      console.error("[cv-access] could not record the request:", error instanceof Error ? error.name : "error");
    }
    return { ok: true, record };
  }
}

export const postgresCVAccessService = new PostgresCVAccessService();
