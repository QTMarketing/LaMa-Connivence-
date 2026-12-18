import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import AboutClient from './AboutClient';

// Server wrapper: the page body is a client component, which cannot export
// metadata or emit JSON-LD on the server.
const DESCRIPTION =
  'Your trusted neighborhood stop — fresh food, daily essentials, and the people who know your order.';

export const metadata: Metadata = pageMetadata(
  'About Us | LaMa Convenience',
  DESCRIPTION,
  '/about',
);

const jsonLd = pageJsonLd(
  {
    type: 'AboutPage',
    name: 'About Us',
    description: DESCRIPTION,
    path: '/about',
    crumbs: [{ name: 'About Us', path: '/about' }],
  },
);

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutClient />
    </>
  );
}
