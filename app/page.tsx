import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { getPublishedBlogs } from '@/lib/blog/queries';
import { getHomepagePromos } from '@/lib/deals/queries';
import { getAllStores } from '@/lib/stores/queries';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo/organization';
import { SITE_LOGO, SITE_NAME, SITE_URL, absoluteUrl } from '@/lib/seo/site';
import { getPublishedHeroSlides, getSiteSettings } from '@/lib/settings/queries';

import HomeClient from './HomeClient';

// Promo cards, posts and hero slides are admin-editable.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'LaMa | Your Neighborhood Convenience',
    description: 'Fresh food, cold drinks, and everyday essentials at LaMa.',
    images: [absoluteUrl(SITE_LOGO)],
  },
};

export default async function Home() {
  const [promoSlides, blogCards, heroSlides, settings, stores] = await Promise.all([
    getHomepagePromos(),
    getPublishedBlogs(3),
    getPublishedHeroSlides(),
    getSiteSettings(),
    getAllStores(),
  ]);

  return (
    <>
      <JsonLd data={[organizationJsonLd(settings, stores), websiteJsonLd()]} />
      <HomeClient
        promoSlides={promoSlides}
        blogCards={blogCards}
        heroSlides={heroSlides}
        hiringQaReadOnly={process.env.NODE_ENV === 'development' && process.env.HIRING_QA_READ_ONLY === '1'}
      />
    </>
  );
}
