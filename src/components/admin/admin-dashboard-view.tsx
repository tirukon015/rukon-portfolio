"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { CheckCircle2, XCircle, Ban, LogOut, ShieldCheck, History, Link2, FileUp } from "lucide-react";
import type { AccessRequest, AccessAuditLog } from "@/lib/access/types";

type CvDocumentInfo = { size: number; sha256: string; updatedAt: string };

interface Props {
  initialRequests: AccessRequest[];
  initialLogs: AccessAuditLog[];
  storage: "ok" | "not-configured" | "unreachable";
  initialCvDocument: CvDocumentInfo | null;
  /** False when approval emails cannot reach a visitor, so links are handed over by hand. */
  visitorEmail: boolean;
}

export function AdminDashboardView({ initialRequests, initialLogs, storage, initialCvDocument, visitorEmail }: Props) {
  const [requests, setRequests] = useState<AccessRequest[]>(initialRequests);
  const [logs] = useState<AccessAuditLog[]>(initialLogs);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected" | "revoked">("all");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  // A link is returned by the server once, at the moment it is issued.
  const [issuedLink, setIssuedLink] = useState<{ id: string; link: string; emailed: boolean } | null>(null);
  const [cvDocument, setCvDocument] = useState<CvDocumentInfo | null>(initialCvDocument);
  const [uploading, setUploading] = useState(false);

  async function handleCvUpload(file: File | undefined) {
    if (!file) return;
    setNotice(null);
    if (file.type !== "application/pdf") {
      setNotice({ tone: "error", text: "Choose a PDF file." });
      return;
    }
    setUploading(true);
    try {
      const res = await fetch("/api/admin/cv", {
        method: "PUT",
        headers: { "Content-Type": "application/pdf" },
        body: file,
      });
      const json = await res.json();
      if (res.ok) {
        setCvDocument(json.document);
        setNotice({ tone: "ok", text: "CV stored. Visitors with a grant now receive this file." });
      } else {
        setNotice({ tone: "error", text: json.error || "The file could not be stored." });
      }
    } catch {
      setNotice({ tone: "error", text: "Network error while uploading." });
    } finally {
      setUploading(false);
    }
  }

  async function handleAction(id: string, action: "approve" | "reject" | "revoke" | "reissue", expiresInDays = 7) {
    setLoadingId(id);
    try {
      const res = await fetch(`/api/admin/requests/${id}/action`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, expiresInDays }),
      });

      setNotice(null);
      if (res.ok) {
        const json = await res.json();
        setRequests((prev) =>
          prev.map((r) => (r.id === id ? json.request : r))
        );
        setIssuedLink(json.magicLink ? { id, link: json.magicLink, emailed: Boolean(json.emailed) } : null);
      } else {
        const json = await res.json().catch(() => ({}));
        setNotice({ tone: "error", text: json.error || "Action failed. Refresh and check your admin session." });
      }
    } catch {
      setNotice({ tone: "error", text: "Network error." });
    } finally {
      setLoadingId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  const filteredRequests = requests.filter((r) => (filter === "all" ? true : r.status === filter));

  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const approvedCount = requests.filter((r) => r.status === "approved").length;
  const revokedCount = requests.filter((r) => r.status === "revoked").length;

  return (
    <div className="pt-10 pb-24 sm:pb-32">
      <Container>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <ShieldCheck size={14} />
              <span>Admin Access Console</span>
            </div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-text">
              Confidentiality Access Requests
            </h1>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs text-text-muted transition-colors hover:border-border-strong hover:text-text"
          >
            <LogOut size={13} />
            <span>Sign Out</span>
          </button>
        </div>

        {storage !== "ok" && (
          <p role="alert" data-storage-warning className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-text">
            {storage === "not-configured"
              ? "No database is connected (DATABASE_URL is not set), so access requests cannot be stored and the CV cannot be uploaded. See docs/DATABASE.md."
              : "The database is not reachable right now. Nothing below is current."}
          </p>
        )}

        <div role="status" aria-live="polite">
          {notice && (
            <p
              className={`mt-6 rounded-xl border p-4 text-sm text-text ${
                notice.tone === "ok" ? "border-emerald-500/40 bg-emerald-500/10" : "border-red-500/40 bg-red-500/10"
              }`}
            >
              {notice.text}
            </p>
          )}
        </div>

        {/* CV document */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-bg-elevated p-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-text-faint">CV document</span>
            <p className="mt-1 text-sm text-text-muted">
              {cvDocument
                ? `Stored ${new Date(cvDocument.updatedAt).toLocaleString()}, ${Math.round(cvDocument.size / 1024)} KB, checksum ${cvDocument.sha256.slice(0, 12)}`
                : "Nothing stored. Visitors who request the CV are told it is unavailable."}
            </p>
          </div>
          <label
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-xs text-text-muted transition-colors focus-within:border-accent hover:border-border-strong hover:text-text ${
              storage !== "ok" || uploading ? "pointer-events-none opacity-50" : ""
            }`}
          >
            <FileUp size={13} />
            <span>{uploading ? "Uploading…" : cvDocument ? "Replace PDF" : "Upload PDF"}</span>
            <input
              type="file"
              accept="application/pdf"
              className="sr-only"
              disabled={storage !== "ok" || uploading}
              onChange={(e) => {
                void handleCvUpload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
        </div>

        {/* Stats Metrics */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-bg-elevated p-4">
            <span className="font-mono text-xs uppercase tracking-wider text-text-faint">Pending</span>
            <p className="mt-2 text-2xl font-bold text-accent">{pendingCount}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg-elevated p-4">
            <span className="font-mono text-xs uppercase tracking-wider text-text-faint">Active Approved</span>
            <p className="mt-2 text-2xl font-bold text-emerald-400">{approvedCount}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg-elevated p-4">
            <span className="font-mono text-xs uppercase tracking-wider text-text-faint">Revoked / Rejected</span>
            <p className="mt-2 text-2xl font-bold text-red-400">{revokedCount}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg-elevated p-4">
            <span className="font-mono text-xs uppercase tracking-wider text-text-faint">Total Audit Logs</span>
            <p className="mt-2 text-2xl font-bold text-text-muted">{logs.length}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-border pb-4">
          {(["all", "pending", "approved", "rejected", "revoked"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                filter === tab
                  ? "bg-accent text-accent-contrast font-semibold"
                  : "bg-bg-elevated border border-border text-text-muted hover:border-border-strong hover:text-text"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Request Items */}
        <div className="mt-8 flex flex-col gap-4">
          {filteredRequests.length === 0 ? (
            <div className="rounded-2xl border border-border bg-bg-elevated/40 p-12 text-center text-sm text-text-faint">
              No access requests matching current filter.
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-bg-elevated p-6 shadow-[var(--shadow-card)] transition-colors hover:border-border-strong lg:flex-row lg:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-lg font-semibold text-text">{req.name}</span>
                    <span className="font-mono text-xs text-text-muted">({req.email})</span>
                    <StatusBadge status={req.status} />
                  </div>

                  {(req.company || req.role) && (
                    <p className="mt-1 text-xs text-text-faint font-mono">
                      {req.role} {req.role && req.company ? "at" : ""} {req.company}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-text-muted">
                    <span className="font-mono text-xs text-text-faint">Reason: </span>
                    {req.reason}
                  </p>

                  {issuedLink?.id === req.id && (
                    <div className="mt-4 rounded-lg border border-border-strong bg-bg p-3">
                      <p className="text-xs text-text-muted">
                        {issuedLink.emailed
                          ? "A single-use link was emailed to the requester. It is also shown here once:"
                          : visitorEmail
                            ? "The email could not be sent. Send this single-use link yourself; it is shown once:"
                            : "Email to visitors is not configured. Send this single-use link yourself; it is shown once:"}
                      </p>
                      <input
                        readOnly
                        aria-label="Single-use access link"
                        value={issuedLink.link}
                        onFocus={(e) => e.currentTarget.select()}
                        className="mt-2 w-full rounded border border-border bg-bg-elevated px-2 py-1.5 font-mono text-[11px] text-text"
                      />
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-4 font-mono text-[11px] text-text-faint">
                    <span>Submitted: {new Date(req.createdAt).toLocaleDateString()}</span>
                    {req.expiresAt && (
                      <span className="text-accent">
                        Expires: {new Date(req.expiresAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {req.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleAction(req.id, "approve", 7)}
                        disabled={loadingId === req.id}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-strong"
                      >
                        <CheckCircle2 size={13} />
                        <span>Approve (7d)</span>
                      </button>
                      <button
                        onClick={() => handleAction(req.id, "reject")}
                        disabled={loadingId === req.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs text-red-400 transition-colors hover:border-red-400/50"
                      >
                        <XCircle size={13} />
                        <span>Reject</span>
                      </button>
                    </>
                  )}

                  {req.status === "approved" && (
                    <button
                      onClick={() => handleAction(req.id, "reissue")}
                      disabled={loadingId === req.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs text-text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <Link2 size={13} />
                      <span>New link</span>
                    </button>
                  )}

                  {req.status === "approved" && (
                    <button
                      onClick={() => handleAction(req.id, "revoke")}
                      disabled={loadingId === req.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 font-mono text-xs text-red-400 transition-colors hover:bg-red-500/20"
                    >
                      <Ban size={13} />
                      <span>Revoke Access</span>
                    </button>
                  )}

                  {req.status === "rejected" && (
                    <button
                      onClick={() => handleAction(req.id, "approve", 7)}
                      disabled={loadingId === req.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs text-text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>Reconsider & Approve</span>
                    </button>
                  )}

                  {req.status === "revoked" && (
                    <button
                      onClick={() => handleAction(req.id, "approve", 7)}
                      disabled={loadingId === req.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs text-text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>Re-activate Access</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Security Audit Log */}
        <div className="mt-16 border-t border-border pt-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-text-faint">
            <History size={13} />
            <span>Security & Access Audit Trail (Latest 50)</span>
          </div>

          <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-bg-elevated">
            {logs.slice(0, 50).map((log) => (
              <div key={log.id} className="flex flex-col justify-between gap-2 p-4 text-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-accent uppercase tracking-wider text-[11px]">{log.action}</span>
                  <span className="text-text-muted">{log.details}</span>
                </div>
                <span className="font-mono text-text-faint shrink-0 text-[11px]">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

function StatusBadge({ status }: { status: AccessRequest["status"] }) {
  if (status === "approved") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
        Approved
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-400">
        Pending Review
      </span>
    );
  }
  if (status === "rejected") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-faint">
        Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-red-400">
      Revoked
    </span>
  );
}
