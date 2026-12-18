import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import VendorsClient from './VendorsClient';

// Server wrapper: the page body is a client component, which cannot export
// metadata or emit JSON-LD on the server.
const DESCRIPTION =
  'Partner with us to bring your products to our customers.';

export const metadata: Metadata = pageMetadata(
  'Vendor Information | LaMa Convenience',
  DESCRIPTION,
  '/vendors',
);

const jsonLd = pageJsonLd(
  {
    type: 'WebPage',
    name: 'Vendor Information',
    description: DESCRIPTION,
    path: '/vendors',
    crumbs: [{ name: 'Vendors', path: '/vendors' }],
  },
);

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <VendorsClient />
    </>
  );
}
