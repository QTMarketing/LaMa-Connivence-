import type { Metadata } from 'next';

import LegalPage, {
  LegalContact,
  LegalLink,
  LegalList,
  LegalSection,
} from '@/components/LegalPage';
import JsonLd from '@/components/JsonLd';
import { pageJsonLd } from '@/lib/seo/pages';
import { absoluteUrl } from '@/lib/seo/site';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/terms-of-service') },
  title: 'Terms of Service | LaMa Convenience',
  description:
    'The terms that apply when you use the LaMa Convenience website, including deals, store information and job applications.',
};

export const dynamic = 'force-dynamic';

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ name: 'Terms of Service', description: metadata.description ?? undefined, path: '/terms-of-service', crumbs: [{ name: 'Terms of Service', path: '/terms-of-service' }] })} />
    <LegalPage
      title="Terms of Service"
      subtitle="The terms that govern your use of the LaMa Convenience website."
    >
      <LegalSection title="Acceptance of Terms">
        <p>
          These terms apply to your use of this website, which is operated by
          LaMa Convenience (&ldquo;LaMa&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;). By using the site you agree to them. If you do not
          agree, please do not use the site.
        </p>
      </LegalSection>

      <LegalSection title="Using the Website">
        <p>
          You may use this website for personal, non-commercial purposes such as
          finding a store, checking deals and applying for a job. You agree not
          to:
        </p>
        <LegalList>
          <li>Break the law or infringe anyone&rsquo;s rights while using the site</li>
          <li>
            Try to gain unauthorized access to the site, its admin area or the
            systems behind it
          </li>
          <li>
            Disrupt the site, or use bots or scrapers to collect its content in
            bulk
          </li>
          <li>Submit false, misleading or harmful information, or files containing malware</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Store Information, Products and Deals">
        <p>
          We work to keep this website accurate, but details change. Store
          hours, phone numbers, services, product availability and prices can
          differ from store to store and may change without notice. Please
          confirm with the store before making a special trip.
        </p>
        <p>
          Deals and promotions are available at participating locations, while
          supplies last, and may have end dates or other conditions. Prices
          shown do not include tax unless stated. If the website and a store
          disagree about a price or offer, the price at the store applies. We
          may correct errors and withdraw offers at any time.
        </p>
      </LegalSection>

      <LegalSection title="Job Applications">
        <p>
          When you apply for a role, you confirm that the information you give
          us is true and your own. Sending an application does not guarantee an
          interview or a job, and it does not create an employment relationship.
          Our <LegalLink href="/privacy-policy">Privacy Policy</LegalLink>{' '}
          explains how we handle your application.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual Property">
        <p>
          The LaMa name and logo, and the text, design and images we created
          for this site, belong to LaMa or its licensors. You may view and print
          pages for personal use, but you may not copy, republish or sell them
          without our written permission.
        </p>
        <p>
          Other brand names, logos and product images shown on the site belong
          to their respective owners and are used to identify the products we
          carry.
        </p>
      </LegalSection>

      <LegalSection title="Links to Other Websites">
        <p>
          This website links to services we do not run, such as Google Maps for
          directions. We are not responsible for their content or how they
          handle your information.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimer">
        <p>
          This website is provided &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo;. To the fullest extent the law allows, we make no
          warranties about the site, including that it will be uninterrupted,
          error-free or accurate at all times.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of Liability">
        <p>
          To the fullest extent the law allows, LaMa is not liable for indirect,
          incidental or consequential losses arising from your use of, or
          inability to use, this website. Nothing in these terms limits any
          rights you have under law that cannot be limited, or any liability
          that cannot be excluded.
        </p>
      </LegalSection>

      <LegalSection title="Changes to These Terms">
        <p>
          We may update these terms from time to time. The new version applies
          from the date it is posted here, shown as &ldquo;Last updated&rdquo;
          at the top of the page.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <LegalContact purpose="For questions about these terms:" />
      </LegalSection>
    </LegalPage>
    </>
  );
}
