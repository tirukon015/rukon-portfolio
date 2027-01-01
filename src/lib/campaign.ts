/**
 * Campaign tags (UTM) on links to this site.
 *
 * One convention, so LinkedIn traffic is one row in Google Analytics and not
 * five: lower case, underscores, `linkedin` / `social`. What each campaign
 * name means: docs/seo-audit/LINKEDIN_TRAFFIC_TRACKING.md. Only links placed
 * on other sites are tagged. Never tag an internal link: it would start a new
 * session and overwrite where the visitor really came from.
 */
export function campaignUrl(url: string, source: string, campaign: string): string {
  const tagged = new URL(url);
  tagged.searchParams.set("utm_source", source);
  tagged.searchParams.set("utm_medium", "social");
  tagged.searchParams.set("utm_campaign", campaign);
  return tagged.toString();
}

/** Each network's share dialog for a page. Plain links: no script is loaded. */
export function shareTargets(url: string): { name: string; href: string }[] {
  const tagged = (source: string) => encodeURIComponent(campaignUrl(url, source, "share_button"));
  return [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${tagged("linkedin")}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${tagged("facebook")}` },
    { name: "X", href: `https://x.com/intent/post?url=${tagged("x")}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${tagged("whatsapp")}` },
  ];
}
