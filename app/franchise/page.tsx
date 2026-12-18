import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import FranchiseClient from './FranchiseClient';

// Server wrapper: the page body is a client component, which cannot export
// metadata or emit JSON-LD on the server.
const DESCRIPTION =
  'Own your own LaMa Convenience store and join a growing brand.';

export const metadata: Metadata = pageMetadata(
  'Franchise Opportunities | LaMa Convenience',
  DESCRIPTION,
  '/franchise',
);

const jsonLd = pageJsonLd(
  {
    type: 'WebPage',
    name: 'Franchise Opportunities',
    description: DESCRIPTION,
    path: '/franchise',
    crumbs: [{ name: 'Franchise', path: '/franchise' }],
  },
);

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <FranchiseClient />
    </>
  );
}
