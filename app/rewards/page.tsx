import { getFaqs } from '@/lib/settings/queries';

import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { faqEntities, pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import RewardsClient from './RewardsClient';

// Same wording as the page's own hero (components/RewardsHero.tsx).
const DESCRIPTION =
  'Join LaMa Rewards. Free to join. Earn points on every visit and redeem them for the food and drinks you already buy.';

export const metadata: Metadata = pageMetadata('LaMa Rewards | LaMa Convenience', DESCRIPTION, '/rewards');

export const dynamic = 'force-dynamic';

export default async function RewardsPage() {
  const faqs = await getFaqs('rewards');

  // FAQPage only when the admin has FAQs to show; an empty FAQPage is invalid.
  const jsonLd = pageJsonLd(
    {
      type: faqs.length ? 'FAQPage' : 'WebPage',
      name: 'LaMa Rewards',
      description: DESCRIPTION,
      path: '/rewards',
      crumbs: [{ name: 'Rewards', path: '/rewards' }],
    },
    faqs.length ? { mainEntity: faqEntities(faqs) } : {},
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <RewardsClient faqs={faqs} />
    </>
  );
}
