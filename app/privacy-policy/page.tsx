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
  alternates: { canonical: absoluteUrl('/privacy-policy') },
  title: 'Privacy Policy | LaMa Convenience',
  description:
    'What personal information LaMa Convenience collects through this website, how it is used, who it is shared with, and the choices you have.',
};

// The contact block reads site settings, which change without a deploy.
export const dynamic = 'force-dynamic';

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ name: 'Privacy Policy', description: metadata.description ?? undefined, path: '/privacy-policy', crumbs: [{ name: 'Privacy Policy', path: '/privacy-policy' }] })} />
    <LegalPage
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your personal information."
    >
      <LegalSection title="Who This Policy Covers">
        <p>
          This policy explains how LaMa Convenience (&ldquo;LaMa&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information
          collected through this website. It covers people who browse the site,
          apply for a job with us, or sign up to hear from us.
        </p>
        <p>
          It does not cover purchases made in our stores, or other websites we
          link to, which have their own policies.
        </p>
      </LegalSection>

      <LegalSection title="Information We Collect">
        <p>
          <strong>Job applications.</strong> When you apply for a role or send
          us your details, we collect:
        </p>
        <LegalList>
          <li>Your full name, email address and phone number</li>
          <li>The position you are applying for and, if you choose one, the store you prefer</li>
          <li>Anything you write in the &ldquo;Why do you want this job?&rdquo; box</li>
          <li>
            Your CV or resume, if you upload one, together with everything you
            have included in it
          </li>
        </LegalList>
        <p>
          Please do not include sensitive details we have not asked for, such as
          your Social Security number, date of birth, bank details or health
          information.
        </p>
        <p>
          <strong>Newsletter.</strong> If you subscribe to our newsletter, we
          collect the email address you give us.
        </p>
        <p>
          <strong>Messages you send us.</strong> If you contact us, we keep your
          message and the contact details you provide so that we can reply.
        </p>
        <p>
          <strong>Technical information.</strong> Like most websites, our
          servers automatically receive your IP address, browser type, device
          type, the pages you request and the time of each request. We use this
          to deliver the site, keep it secure and limit abuse &mdash; for
          example, we use your IP address to limit how many applications can be
          sent from one connection in an hour.
        </p>
        <p>
          We do not ask for your precise location. The store locator works from
          the city, address or ZIP code you type in.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Your Information">
        <LegalList>
          <li>
            To review your application, contact you about it, and consider you
            for the role you applied for and for other openings at our stores
          </li>
          <li>To send you the newsletter you asked for</li>
          <li>To answer your questions and requests</li>
          <li>To run, secure and troubleshoot the website</li>
          <li>To meet our legal obligations and protect our rights</li>
        </LegalList>
        <p>
          We do not use your information for automated hiring decisions. A
          person on our team reads every application.
        </p>
      </LegalSection>

      <LegalSection title="How We Share Your Information">
        <p>
          We do not sell your personal information, and we do not share it with
          anyone for their own advertising.
        </p>
        <p>We share it only in these cases:</p>
        <LegalList>
          <li>
            <strong>Within LaMa.</strong> Applications are seen by the hiring
            staff and store managers who need them to fill the role.
          </li>
          <li>
            <strong>Service providers.</strong> Companies that run parts of the
            site for us handle information on our behalf: website hosting and
            file storage, our database, and the email service that notifies our
            hiring team when an application arrives. They may use it only to
            provide those services to us.
          </li>
          <li>
            <strong>Legal reasons.</strong> When the law requires it, or when it
            is needed to protect the safety, rights or property of our
            customers, our staff or LaMa.
          </li>
          <li>
            <strong>Business changes.</strong> If stores or the business are
            sold or merged, information may transfer to the new owner, who must
            continue to honor this policy.
          </li>
        </LegalList>
        <p>
          Some features load content from other companies. The store map loads
          map tiles from a mapping provider, and &ldquo;Get Directions&rdquo;
          opens Google Maps. Those companies receive your IP address when your
          browser contacts them and handle it under their own privacy policies.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          This website does not use advertising or analytics cookies. See our{' '}
          <LegalLink href="/cookie-policy">Cookie Policy</LegalLink> for details.
        </p>
      </LegalSection>

      <LegalSection title="How Long We Keep It">
        <LegalList>
          <li>
            <strong>Job applications</strong> are kept for as long as we are
            considering you for current or future openings, and for as long
            afterward as employment law requires us to keep hiring records. You
            can ask us to delete your application at any time.
          </li>
          <li>
            <strong>Newsletter email addresses</strong> are kept until you
            unsubscribe.
          </li>
          <li>
            <strong>Server logs</strong> are kept for a limited period for
            security and troubleshooting.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="How We Protect It">
        <p>
          The site is served over an encrypted connection. Applications are
          stored in an access-controlled database, and the site gives access to
          uploaded CVs only to signed-in staff with permission to review
          applications. No system is perfectly secure, so we cannot guarantee
          absolute security, but we limit access to the people who need it.
        </p>
      </LegalSection>

      <LegalSection title="Your Choices and Rights">
        <p>You can ask us to:</p>
        <LegalList>
          <li>Tell you what personal information we hold about you</li>
          <li>Correct information that is wrong or out of date</li>
          <li>Delete your information, including a job application</li>
          <li>Stop sending you the newsletter</li>
        </LegalList>
        <p>
          We will not treat you differently for making a request. Depending on
          where you live, state law may give you additional rights; California
          residents can read more on our{' '}
          <LegalLink href="/california-privacy">California Privacy Rights</LegalLink>{' '}
          page.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          This website is not directed to children under 13, and we do not
          knowingly collect personal information from them. If you believe a
          child has given us information, contact us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          We may update this policy as the website or the law changes. When we
          do, we will post the new version here and change the &ldquo;Last
          updated&rdquo; date at the top of the page.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <LegalContact purpose="For privacy questions, or to make any of the requests described above:" />
      </LegalSection>
    </LegalPage>
    </>
  );
}
