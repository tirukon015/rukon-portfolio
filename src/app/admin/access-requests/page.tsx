import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  verifyAdminSession,
  ADMIN_COOKIE_NAME,
  listAccessRequests,
  getAccessAuditLogs,
} from "@/lib/access/service";
import { getStoredCVInfo } from "@/lib/cv-access/document";
import { isDatabaseConfigured } from "@/lib/db/client";
import { canEmailVisitors } from "@/lib/email";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { AdminDashboardView } from "@/components/admin/admin-dashboard-view";

export const metadata: Metadata = {
  title: "Access Management | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminAccessRequestsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!(await verifyAdminSession(token))) {
    return <AdminLoginForm />;
  }

  // The dashboard still opens without a database, and says what is missing:
  // an empty list would look like "no requests" when it means "no storage".
  let storage: "ok" | "not-configured" | "unreachable" = isDatabaseConfigured() ? "ok" : "not-configured";
  let requests: Awaited<ReturnType<typeof listAccessRequests>> = [];
  let logs: Awaited<ReturnType<typeof getAccessAuditLogs>> = [];
  let cvDocument: Awaited<ReturnType<typeof getStoredCVInfo>> = null;

  if (storage === "ok") {
    try {
      [requests, logs, cvDocument] = await Promise.all([listAccessRequests(), getAccessAuditLogs(), getStoredCVInfo()]);
    } catch (error) {
      console.error("Admin dashboard could not read storage:", error instanceof Error ? error.name : "error");
      storage = "unreachable";
    }
  }

  return (
    <AdminDashboardView
      initialRequests={requests}
      initialLogs={logs}
      storage={storage}
      initialCvDocument={cvDocument}
      visitorEmail={canEmailVisitors()}
    />
  );
}
