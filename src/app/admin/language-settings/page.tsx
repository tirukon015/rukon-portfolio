import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { LanguageSettingsView } from "@/components/admin/language-settings-view";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/access/service";
import { isDatabaseConfigured } from "@/lib/db/client";
import { i18nAdminState, unreadableState, type I18nAdminState } from "@/lib/i18n/admin-api";
import { allCountries } from "@/lib/i18n/config";

export const metadata: Metadata = {
  title: "Language Settings | Admin",
  robots: { index: false, follow: false },
};

export default async function LanguageSettingsPage() {
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  if (!(await verifyAdminSession(token))) return <AdminLoginForm />;

  // Without a database the screen shows the built-in defaults, read-only.
  let storage: "ok" | "not-configured" | "unreachable" = isDatabaseConfigured() ? "ok" : "not-configured";
  let state: I18nAdminState;
  try {
    state = await i18nAdminState();
  } catch (error) {
    console.error("Language settings could not be read:", error instanceof Error ? error.name : "error");
    storage = "unreachable";
    state = unreadableState();
  }

  return <LanguageSettingsView initialState={state} storage={storage} countries={allCountries()} />;
}
