/**
 * One source for the public origin, so the sitemap, canonical URLs and JSON-LD
 * never disagree about which host they point at. Same env var and fallback the
 * sitemap and robots.txt routes already used.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://la-ma-connivence.vercel.app'
).replace(/\/+$/, '');

export const SITE_NAME = 'LaMa Convenience';

/** Brand mark used as the publisher logo in structured data. */
export const SITE_LOGO = '/Lama.png';

/** Turns a site-relative path into an absolute URL; absolute URLs pass through. */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}
