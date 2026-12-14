import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    /*
     * /en/access is not disallowed, on purpose. The page carries a noindex
     * directive (meta tag and X-Robots-Tag header), and a crawler only obeys
     * a noindex it is allowed to fetch: disallowing the URL as well hid the
     * directive and left the address indexable by reference. The page is a
     * public request form with nothing confidential on it. The token route
     * under it stays disallowed, like the admin and API routes, so no crawler
     * is ever invited to request a sign-in link.
     */
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/access/verify"] },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
