import type { Metadata } from 'next';

import { getAllDrinks, getFeaturedDrinks } from '@/lib/drinks/queries';

import JsonLd from '@/components/JsonLd';
import { itemList, pageJsonLd } from '@/lib/seo/pages';
import { absoluteUrl } from '@/lib/seo/site';

import DrinksClient from './DrinksClient';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/drinks') },
  title: 'Drinks | LaMa Convenience',
  description:
    'Fountain drinks, bottled soda and seasonal beverage offers at LaMa Convenience.',
};

export const dynamic = 'force-dynamic';

export default async function DrinksPage() {
  const [drinks, featured] = await Promise.all([
    getAllDrinks(),
    getFeaturedDrinks(),
  ]);

  // Drink offers have no pages of their own, so the list carries names only.
  const jsonLd = pageJsonLd(
    {
      type: 'CollectionPage',
      name: 'Drinks',
      description: metadata.description ?? undefined,
      path: '/drinks',
      crumbs: [{ name: 'Drinks', path: '/drinks' }],
    },
    { mainEntity: itemList(drinks.map((drink) => ({ name: drink.title }))) },
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <DrinksClient drinks={drinks} featured={featured} />
    </>
  );
}
