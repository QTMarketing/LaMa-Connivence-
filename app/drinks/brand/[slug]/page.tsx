import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import BrandDrinksClient from './BrandDrinksClient';

type Props = { params: Promise<{ slug: string }> };

// Same slug-to-name rule the client page uses for its heading.
function slugToBrand(slug: string): string {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = slugToBrand(slug);
  return pageMetadata(
    `${brand} Drinks | LaMa Convenience`,
    `${brand} drink offers at LaMa Convenience.`,
    `/drinks/brand/${slug}`,
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const brand = slugToBrand(slug);
  const path = `/drinks/brand/${slug}`;

  return (
    <>
      <JsonLd
        data={pageJsonLd({
          type: 'CollectionPage',
          name: `${brand} Drinks`,
          path,
          crumbs: [
            { name: 'Drinks', path: '/drinks' },
            { name: brand, path },
          ],
        })}
      />
      <BrandDrinksClient />
    </>
  );
}
