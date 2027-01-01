/**
 * Campaign tags (UTM) on links to this site.
 *
 * One convention, so LinkedIn traffic is one row in Google Analytics and not
 * five: lower case, underscores, `linkedin` / `social`. What each campaign
 * name means: docs/seo-audit/LINKEDIN_TRAFFIC_TRACKING.md. Only links placed
 * on other sites are tagged. Never tag an internal link: it would start a new
 * session and overwrite where the visitor really came from.
 */
export function linkedInCampaignUrl(url: string, campaign: string): string {
  const tagged = new URL(url);
  tagged.searchParams.set("utm_source", "linkedin");
  tagged.searchParams.set("utm_medium", "social");
  tagged.searchParams.set("utm_campaign", campaign);
  return tagged.toString();
}

/** LinkedIn's share dialog for a page. A plain link: no LinkedIn script is loaded. */
export function linkedInShareHref(url: string): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(linkedInCampaignUrl(url, "share_button"))}`;
}
