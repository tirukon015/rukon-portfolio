export type AccessRequestStatus = "pending" | "approved" | "rejected" | "revoked";

/**
 * An access request as the rest of the application sees it.
 *
 * It carries no token of any kind. The magic link and the session exist in
 * the database only as a hash and a nonce, and this object is what the admin
 * dashboard serialises to a browser.
 */
export interface AccessRequest {
  id: string;
  name: string;
  email: string;
  company?: string;
  role?: string;
  reason: string;
  status: AccessRequestStatus;
  createdAt: string;
  updatedAt: string;
  approvedAt?: string;
  expiresAt?: string;
  decisionReason?: string;
}

export type AccessAuditAction =
  | "request_submitted"
  | "approved"
  | "rejected"
  | "revoked"
  | "session_authenticated"
  | "session_revoked"
  | "link_reissued"
  | "admin_signed_in"
  | "admin_signed_out"
  | "cv_document_replaced";

export interface AccessAuditLog {
  id: string;
  requestId?: string;
  action: AccessAuditAction;
  timestamp: string;
  details?: string;
}
