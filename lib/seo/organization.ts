import type { SiteSettings } from '@/lib/settings/keys';
import type { Store } from '@/lib/storeData';

import { SITE_LOGO, SITE_NAME, SITE_URL, absoluteUrl } from './site';

/**
 * The site's Organization and WebSite entities. Every page refers to the same
 * @id, so search engines treat the home page, blog and posts as one publisher.
 *
 * Facts about the parent company come from CSP's 2026 Top 202 profile
 * (https://www.cspdailynews.com/top-202-convenience-stores-2026/quick-track):
 * established 2004, based in Bedford, Texas, select locations moving to the
 * LaMa brand. Store count is left out on purpose: CSP (136) and CSNews (71)
 * disagree for the same period.
 *
 * areaServed comes from the store data, not CSP: the user chose the store list
 * as the source of truth for states for now (CSP's 2026 profile names only TX,
 * AR and NM; the store data also has LA, MS and OK).
 */

const STATE_NAMES: Record<string, string> = {
  AR: 'Arkansas',
  LA: 'Louisiana',
  MS: 'Mississippi',
  NM: 'New Mexico',
  OK: 'Oklahoma',
  TX: 'Texas',
};

/** Distinct states that have at least one store, most stores first. */
export function statesFromStores(stores: Store[]): string[] {
  const counts = new Map<string, number>();
  for (const store of stores) {
    const name = STATE_NAMES[(store.state ?? '').toUpperCase()];
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([name]) => name);
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const DESCRIPTION = 'Fresh food, cold drinks, and everyday essentials at LaMa.';

const PARENT_ORGANIZATION = {
  '@type': 'Organization',
  name: 'Quick Track Inc.',
  url: 'https://quicktrackinc.com/',
  foundingDate: '2004',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bedford',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
};

/** Compact form for embedding as a publisher (blog posts, the WebSite). */
export function organizationRef() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: absoluteUrl(SITE_LOGO) },
    parentOrganization: PARENT_ORGANIZATION,
  };
}

/**
 * Full Organization for the home page. Social profiles and contact details come
 * from the admin site settings, so only what an editor has actually entered is
 * published; empty settings are omitted rather than guessed.
 */
export function organizationJsonLd(settings: SiteSettings, stores: Store[]) {
  const sameAs = [
    settings.socialFacebook,
    settings.socialInstagram,
    settings.socialTwitter,
  ]
    .map((url) => url.trim())
    .filter((url) => /^https?:\/\//i.test(url));

  const hasContact = Boolean(settings.contactPhone.trim() || settings.contactEmail.trim());

  return {
    '@context': 'https://schema.org',
    ...organizationRef(),
    description: DESCRIPTION,
    areaServed: statesFromStores(stores).map((name) => ({ '@type': 'State', name })),
    sameAs: sameAs.length ? sameAs : undefined,
    contactPoint: hasContact
      ? {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: settings.contactPhone.trim() || undefined,
          email: settings.contactEmail.trim() || undefined,
          areaServed: 'US',
          availableLanguage: 'English',
        }
      : undefined,
  };
}

/**
 * The WebSite entity. No SearchAction: site search is an in-page panel with
 * no results URL, and a SearchAction must point at one.
 */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: DESCRIPTION,
    inLanguage: 'en-US',
    publisher: { '@id': ORG_ID },
  };
}
