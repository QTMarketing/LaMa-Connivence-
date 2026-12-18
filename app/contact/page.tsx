import type { Metadata } from 'next';

import InnerHero from '@/components/InnerHero';
import { getSiteSettings } from '@/lib/settings/queries';

import ContactClient from './ContactClient';
import JsonLd from '@/components/JsonLd';
import { pageJsonLd } from '@/lib/seo/pages';
import { absoluteUrl } from '@/lib/seo/site';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/contact') },
  title: 'Contact Us | LaMa Convenience',
  description: 'Get in touch with the LaMa Convenience team.',
};

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd data={pageJsonLd({ type: 'ContactPage', name: 'Contact Us', description: metadata.description ?? undefined, path: '/contact', crumbs: [{ name: 'Contact Us', path: '/contact' }] })} />
    <div className="min-h-screen bg-white">
      <InnerHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with our team."
        imageAlt="LaMa food on orange"
      />
      <ContactClient settings={settings} />
    </div>
    </>
  );
}
