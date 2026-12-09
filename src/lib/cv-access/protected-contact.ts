import { site } from "@/content/site";

/**
 * The contact fields that are released only after an access grant.
 *
 * The phone number is read from the environment and is written nowhere in
 * source: this repository is public, so a value committed here would be
 * published the moment it was pushed, which is what the gate exists to
 * prevent. The email address and the city are already on the public pages, so
 * those two fall back to the public values when their variables are unset.
 *
 * This module is imported only by the route handler, so nothing here reaches
 * a browser that has not been granted access.
 */

export type ProtectedContact = {
  email: string;
  /** Empty when CV_CONTACT_PHONE is not configured; the page then omits it. */
  phone: string;
  address: string;
};

export type ProtectedContactResult = { ok: true; contact: ProtectedContact };

export function loadProtectedContact(): ProtectedContactResult {
  return {
    ok: true,
    contact: {
      email: process.env.CV_CONTACT_EMAIL?.trim() || site.email,
      phone: process.env.CV_CONTACT_PHONE?.trim() || "",
      address: process.env.CV_CONTACT_ADDRESS?.trim() || "Cyberjaya, Selangor, Malaysia",
    },
  };
}
