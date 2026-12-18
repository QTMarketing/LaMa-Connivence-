import type { Metadata } from 'next';

import InnerHero from '@/components/InnerHero';
import { CAMPAIGN } from '@/lib/campaignImages';
import JsonLd from '@/components/JsonLd';
import { getPublishedBlogs } from '@/lib/blog/queries';
import {
  BLOG_DESCRIPTION,
  BLOG_NAME,
  BLOG_PATH,
  blogIndexJsonLd,
} from '@/lib/blog/schema';
import { SITE_LOGO, SITE_NAME, absoluteUrl } from '@/lib/seo/site';

import BlogIndexClient from './BlogIndexClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog & News | LaMa Convenience',
  description: BLOG_DESCRIPTION,
  alternates: { canonical: absoluteUrl(BLOG_PATH) },
  openGraph: {
    type: 'website',
    title: `${BLOG_NAME} | ${SITE_NAME}`,
    description: BLOG_DESCRIPTION,
    url: absoluteUrl(BLOG_PATH),
    siteName: SITE_NAME,
    images: [absoluteUrl(SITE_LOGO)],
  },
};

export default async function BlogPage() {
  const posts = await getPublishedBlogs();

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={blogIndexJsonLd(posts)} />
      <InnerHero
        field="#FAFAF5"
        lead={
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#E55A2B]">
            The LaMa Blog
          </p>
        }
        title="News, guides & stories"
        subtitle="Store openings, coffee guides, community work and new arrivals from your neighborhood LaMa."
        // The default inner band is 21:9; cropped into this 4:3 card it showed
        // mostly empty orange and half a hot dog. This 16:9 spread survives the crop.
        imageSrc={CAMPAIGN.community}
        imageAlt="LaMa hot dogs, taquitos, a fountain soda and a LaMa coffee cup on orange"
      />
      <BlogIndexClient posts={posts} />
    </div>
  );
}
