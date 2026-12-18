import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import AccessibilityClient from './AccessibilityClient';

// Server wrapper: the page body is a client component, which cannot export
// metadata or emit JSON-LD on the server.
const DESCRIPTION =
  'We are committed to ensuring our website and stores are accessible to everyone.';

export const metadata: Metadata = pageMetadata(
  'Accessibility | LaMa Convenience',
  DESCRIPTION,
  '/accessibility',
);

const jsonLd = pageJsonLd(
  {
    type: 'WebPage',
    name: 'Accessibility',
    description: DESCRIPTION,
    path: '/accessibility',
    crumbs: [{ name: 'Accessibility', path: '/accessibility' }],
  },
);

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <AccessibilityClient />
    </>
  );
}
