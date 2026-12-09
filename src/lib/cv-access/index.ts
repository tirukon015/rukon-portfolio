import { postgresCVAccessService } from "./postgres-service";
import type { CVAccessService } from "./types";

export type {
  CVAccessRecord,
  CVAccessRequest,
  CVAccessResult,
  CVAccessService,
} from "./types";

/**
 * The single place an implementation is chosen. Requests are recorded in
 * PostgreSQL (`cv_access_requests`); see ./postgres-service.ts for what
 * happens when there is no database.
 */
export function getCVAccessService(): CVAccessService {
  return postgresCVAccessService;
}

/**
 * Which release of the CV is currently being handed out.
 *
 * Recorded against each access request so that a request made today can be
 * matched to the document that was actually served.
 */
export const CV_VERSION = "2026-09";

/** Filename offered to the browser on download. */
export const CV_DOWNLOAD_FILENAME = "Touhidul-Islam-Rukon-CV.pdf";
