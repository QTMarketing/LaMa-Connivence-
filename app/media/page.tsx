import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { BLOG_NAME, BLOG_PATH } from '@/lib/blog/schema';
import { itemList, pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import MediaClient from './MediaClient';

// Server wrapper: the page body is a client component, which cannot export
// metadata or emit JSON-LD on the server.
const DESCRIPTION =
  'Latest news, press releases, and media resources.';

export const metadata: Metadata = pageMetadata(
  'Press Room | LaMa Convenience',
  DESCRIPTION,
  '/media',
);

const jsonLd = pageJsonLd(
  {
    type: 'CollectionPage',
    name: 'Press Room',
    description: DESCRIPTION,
    path: '/media',
    crumbs: [{ name: 'Press Room', path: '/media' }],
  },
  { mainEntity: itemList([{ name: BLOG_NAME, path: BLOG_PATH }]) },
);

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <MediaClient />
    </>
  );
}
