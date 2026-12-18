import { getProductsByCategory } from '@/lib/products/queries';

import type { Metadata } from 'next';

import JsonLd from '@/components/JsonLd';
import { itemList, pageJsonLd, pageMetadata } from '@/lib/seo/pages';

import ServicesClient from './ServicesClient';

// Same wording as the page's own hero (ServicesClient.tsx).
const DESCRIPTION =
  "Everything you need, right when you need it. From financial services to vehicle care, we're here to make your life more convenient.";

export const metadata: Metadata = pageMetadata('Services | LaMa Convenience', DESCRIPTION, '/services');

export default async function ServicesPage() {
  const services = await getProductsByCategory('services');

  const jsonLd = pageJsonLd(
    {
      type: 'CollectionPage',
      name: 'Services',
      description: DESCRIPTION,
      path: '/services',
      crumbs: [{ name: 'Services', path: '/services' }],
    },
    { mainEntity: itemList(services.map((service) => ({ name: service.name }))) },
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicesClient services={services} />
    </>
  );
}
