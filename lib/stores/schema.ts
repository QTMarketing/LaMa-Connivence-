import type { Store } from '@/lib/storeData';
import { ORG_ID } from '@/lib/seo/organization';
import { SITE_NAME, absoluteUrl } from '@/lib/seo/site';

/**
 * schema.org builders for the store locator.
 *
 * Only verified fields are published (see the PROVENANCE note in
 * lib/storeData.ts and PLACEHOLDERS.md):
 *   - openingHours is never emitted: hoursVerified is false on every store, and
 *     "Call to confirm" is not hours. Wrong hours in search results are worse
 *     than none.
 *   - telephone only when phoneVerified.
 *   - streetAddress only when addressComplete; otherwise just city/state/zip.
 *   - no image: the store page shows a generic LaMa storefront photo, not that
 *     store, so claiming it as the store's image would be misleading.
 */

export const STORES_PATH = '/stores';

export function storePath(id: number): string {
  return `${STORES_PATH}/${id}`;
}

/** Most rows are "c-store + gas"; a few are fuel-only or plain c-stores. */
function storeTypes(category: string | undefined): string | string[] {
  const c = (category ?? '').toLowerCase();
  const isStore = c.includes('c-store') || c.includes('qt store') || c === '';
  const hasFuel = c.includes('gas') || c.includes('fuel');
  if (isStore && hasFuel) return ['ConvenienceStore', 'GasStation'];
  if (hasFuel) return 'GasStation';
  return 'ConvenienceStore';
}

function postalAddress(store: Store) {
  // `address` is one line ("1701 Lincoln Ave, Fort Worth"); the street is the
  // part before the first comma, but only when the source had a street number.
  const street = store.addressComplete
    ? store.address.split(',')[0]?.trim()
    : undefined;

  return {
    '@type': 'PostalAddress',
    streetAddress: street || undefined,
    addressLocality: store.city || undefined,
    addressRegion: store.state || undefined,
    postalCode: store.zip || undefined,
    addressCountry: 'US',
  };
}

function breadcrumbs(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** /stores/[id]: one LocalBusiness plus breadcrumbs. */
export function storeJsonLd(store: Store) {
  const url = absoluteUrl(storePath(store.id));
  const phone = store.phoneVerified && store.phone ? store.phone : undefined;

  return [
    {
      '@context': 'https://schema.org',
      '@type': storeTypes(store.category),
      '@id': `${url}#store`,
      name: store.name,
      url,
      address: postalAddress(store),
      geo: {
        '@type': 'GeoCoordinates',
        latitude: store.lat,
        longitude: store.lng,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${store.lat},${store.lng}`,
      telephone: phone,
      parentOrganization: { '@id': ORG_ID, name: SITE_NAME },
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Store Locator', path: STORES_PATH },
      { name: store.name, path: storePath(store.id) },
    ]),
  ];
}

/**
 * /stores: an ItemList pointing at each store page. Entries carry only name and
 * URL; each store's full details live on its own page, so they are not
 * repeated 96 times here.
 */
export function storeListJsonLd(stores: Store[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${SITE_NAME} store locations`,
      url: absoluteUrl(STORES_PATH),
      numberOfItems: stores.length,
      itemListElement: stores.map((store, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: store.name,
        url: absoluteUrl(storePath(store.id)),
      })),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Store Locator', path: STORES_PATH },
    ]),
  ];
}
