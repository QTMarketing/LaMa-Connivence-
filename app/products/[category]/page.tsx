import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import {
  PRODUCT_CATEGORIES,
  getProductCategory,
} from '@/lib/products/categories';
import { getProductsByCategory } from '@/lib/products/queries';

import JsonLd from '@/components/JsonLd';
import { itemList, pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import ProductCategoryClient from './ProductCategoryClient';

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const category = getProductCategory((await params).category);
  if (!category) return { title: 'Not found' };

  return pageMetadata(
    `${category.name} | LaMa Convenience`,
    category.intro,
    `/products/${category.slug}`,
  );
}

export default async function ProductCategoryPage({ params }: Params) {
  const category = getProductCategory((await params).category);
  if (!category) notFound();

  const products = await getProductsByCategory(category.slug);

  const path = `/products/${category.slug}`;
  const jsonLd = pageJsonLd(
    {
      type: 'CollectionPage',
      name: category.name,
      description: category.intro,
      path,
      crumbs: [
        { name: 'Products', path: '/products' },
        { name: category.name, path },
      ],
    },
    { mainEntity: itemList(products.map((product) => ({ name: product.name }))) },
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductCategoryClient category={category} products={products} />
    </>
  );
}
