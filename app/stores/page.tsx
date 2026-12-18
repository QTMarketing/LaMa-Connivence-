import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { getAllStores } from '@/lib/stores/queries';
import { STORES_PATH, storeListJsonLd } from '@/lib/stores/schema';
import { absoluteUrl } from '@/lib/seo/site';

import StoresClient from './StoresClient';

export const metadata: Metadata = {
  title: 'Store Locator | LaMa Convenience',
  description:
    'Find LaMa Convenience stores across Texas, Louisiana, Oklahoma, Arkansas, Mississippi and New Mexico.',
  alternates: { canonical: absoluteUrl(STORES_PATH) },
};

export const dynamic = 'force-dynamic';

export default async function StoresPage() {
  const stores = await getAllStores();

  return (
    <>
      <JsonLd data={storeListJsonLd(stores)} />
      <StoresClient stores={stores} />
    </>
  );
}
