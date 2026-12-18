import type { Metadata } from 'next';

import { getAllDeals, getFeaturedDeals } from '@/lib/deals/queries';

import JsonLd from '@/components/JsonLd';
import { itemList, pageJsonLd } from '@/lib/seo/pages';
import { absoluteUrl } from '@/lib/seo/site';

import DealsClient from './DealsClient';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/deals') },
  title: 'Deals | LaMa Convenience',
  description:
    'Current grill deals, mix and match offers and promotions at LaMa Convenience.',
};

// Deals change whenever the admin edits them.
export const dynamic = 'force-dynamic';

export default async function DealsPage() {
  const [deals, featured] = await Promise.all([
    getAllDeals(),
    getFeaturedDeals(),
  ]);

  // Names and links only — no Offer/price markup (prices can vary by store).
  const jsonLd = pageJsonLd(
    {
      type: 'CollectionPage',
      name: 'Deals',
      description: metadata.description ?? undefined,
      path: '/deals',
      crumbs: [{ name: 'Deals', path: '/deals' }],
    },
    { mainEntity: itemList(deals.map((deal) => ({ name: deal.title, path: `/deals/${deal.id}` }))) },
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <DealsClient deals={deals} featured={featured} />
    </>
  );
}
