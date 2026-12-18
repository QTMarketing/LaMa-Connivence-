import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { PRODUCT_CATEGORIES } from '@/lib/products/categories';
import { itemList, pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import ProductsClient from './ProductsClient';

// Server wrapper: the page body is a client component, which cannot export
// metadata or emit JSON-LD on the server.
const DESCRIPTION =
  'Explore our wide selection of products and categories.';

export const metadata: Metadata = pageMetadata(
  'Our Products | LaMa Convenience',
  DESCRIPTION,
  '/products',
);

const jsonLd = pageJsonLd(
  {
    type: 'CollectionPage',
    name: 'Our Products',
    description: DESCRIPTION,
    path: '/products',
    crumbs: [{ name: 'Products', path: '/products' }],
  },
  { mainEntity: itemList(PRODUCT_CATEGORIES.map((c) => ({ name: c.name, path: `/products/${c.slug}` }))) },
);

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductsClient />
    </>
  );
}
