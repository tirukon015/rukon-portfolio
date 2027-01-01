/**
 * /BingSiteAuth.xml proves to Bing Webmaster Tools that the site is ours.
 *
 * The code comes from `BING_SITE_AUTH` in the hosting settings, so the public
 * repository does not hold it. Without it (locally, in CI) the file is a 404.
 */
export const dynamic = "force-static";

export function GET() {
  const code = process.env.BING_SITE_AUTH?.trim();
  if (!code || !/^[A-F0-9]{32}$/i.test(code)) return new Response("Not found", { status: 404 });
  return new Response(`<?xml version="1.0"?>\n<users>\n  <user>${code}</user>\n</users>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
