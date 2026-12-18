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
  alternates: { canonical: absoluteUrl('/cookie-policy') },
  title: 'Cookie Policy | LaMa Convenience',
  description:
    'How the LaMa Convenience website uses cookies and similar technologies, and how you can control them.',
};

export const dynamic = 'force-dynamic';

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ name: 'Cookie Policy', description: metadata.description ?? undefined, path: '/cookie-policy', crumbs: [{ name: 'Cookie Policy', path: '/cookie-policy' }] })} />
    <LegalPage
      title="Cookie Policy"
      subtitle="Learn how we use cookies on our website."
    >
      <LegalSection title="What Are Cookies">
        <p>
          Cookies are small text files that a website stores on your device.
          They let a site remember you between pages or visits. Similar
          technologies, such as your browser&rsquo;s local storage, work in much
          the same way, and this policy covers those too.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Cookies">
        <p>
          We keep cookies to a minimum. Visitors browsing this website are not
          given any advertising, analytics or tracking cookies by LaMa
          Convenience.
        </p>
        <p>The only cookie the site itself sets is:</p>
        <LegalList>
          <li>
            <strong>Staff sign-in cookie.</strong> A strictly necessary cookie
            that keeps LaMa staff signed in to the site&rsquo;s admin area. It
            is set only when a staff member signs in, and never for customers
            or job applicants.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Content From Other Companies">
        <p>
          A few features load content from other companies, which may set their
          own cookies or receive your IP address when your browser contacts
          them:
        </p>
        <LegalList>
          <li>The store map loads map tiles from a mapping provider.</li>
          <li>
            &ldquo;Get Directions&rdquo; links open Google Maps, which is
            governed by Google&rsquo;s own policies.
          </li>
          <li>Some photographs are loaded from an image hosting service.</li>
        </LegalList>
        <p>We do not control the cookies those companies set.</p>
      </LegalSection>

      <LegalSection title="Managing Cookies">
        <p>
          You can block or delete cookies in your browser settings. Because we
          do not rely on cookies for visitors, the public parts of this website
          keep working if you block them.
        </p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          If we start using analytics, advertising or other optional cookies,
          we will update this page first and, where the law requires it, ask
          for your consent. See our{' '}
          <LegalLink href="/privacy-policy">Privacy Policy</LegalLink> for how
          we handle personal information more generally.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <LegalContact purpose="For questions about cookies on this website:" />
      </LegalSection>
    </LegalPage>
    </>
  );
}
