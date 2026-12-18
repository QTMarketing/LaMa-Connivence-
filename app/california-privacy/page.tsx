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
  alternates: { canonical: absoluteUrl('/california-privacy') },
  title: 'California Privacy Rights | LaMa Convenience',
  description:
    'Information for California residents about the personal information LaMa Convenience collects and the privacy rights available to them.',
};

export const dynamic = 'force-dynamic';

export default function CaliforniaPrivacyPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ name: 'California Privacy Rights', description: metadata.description ?? undefined, path: '/california-privacy', crumbs: [{ name: 'California Privacy Rights', path: '/california-privacy' }] })} />
    <LegalPage
      title="California Privacy Rights"
      subtitle="Information for California residents about their personal information."
    >
      <LegalSection title="About This Notice">
        <p>
          This notice adds to our{' '}
          <LegalLink href="/privacy-policy">Privacy Policy</LegalLink> and is
          for California residents. California law, including the California
          Consumer Privacy Act (CCPA), gives residents specific rights over
          their personal information. We honor the requests described below
          from California residents who use this website.
        </p>
      </LegalSection>

      <LegalSection title="Information We Collect">
        <p>
          In the past 12 months we have collected the following categories of
          personal information through this website:
        </p>
        <LegalList>
          <li>
            <strong>Identifiers</strong> &mdash; name, email address, phone
            number and IP address
          </li>
          <li>
            <strong>Professional or employment information</strong> &mdash; the
            role you applied for, what you tell us about your experience and
            availability, and the contents of any CV or resume you upload
          </li>
          <li>
            <strong>Internet activity</strong> &mdash; the pages you request
            and basic browser and device details recorded in server logs
          </li>
        </LegalList>
        <p>
          We collect this directly from you and automatically from your
          browser. We use it to review job applications, send communications
          you asked for, answer enquiries, and run and secure the website.
        </p>
      </LegalSection>

      <LegalSection title="Selling and Sharing">
        <p>
          We do not sell personal information, and we do not share it for
          cross-context behavioral advertising. We have not done either in the
          past 12 months. We disclose personal information only to service
          providers that run parts of the website for us, as described in our
          Privacy Policy.
        </p>
      </LegalSection>

      <LegalSection title="Your Rights">
        <p>California residents can ask us to:</p>
        <LegalList>
          <li>
            <strong>Know</strong> what personal information we have collected
            about them, where it came from, why we use it and who we disclose
            it to
          </li>
          <li>
            <strong>Delete</strong> personal information we collected from them
          </li>
          <li>
            <strong>Correct</strong> personal information that is inaccurate
          </li>
          <li>
            <strong>Opt out</strong> of the sale or sharing of personal
            information &mdash; there is nothing to opt out of, because we do
            neither
          </li>
        </LegalList>
        <p>
          We will not discriminate against you for using any of these rights.
        </p>
      </LegalSection>

      <LegalSection title="How to Make a Request">
        <LegalContact purpose="To make a request under this notice:" />
        <p>
          We will confirm your identity before acting on a request, usually by
          matching the details you give us against the information we hold. You
          may use an authorized agent; we will ask for proof that the agent is
          acting for you. Some information may be kept where the law allows or
          requires it, for example hiring records we must retain.
        </p>
      </LegalSection>
    </LegalPage>
    </>
  );
}
