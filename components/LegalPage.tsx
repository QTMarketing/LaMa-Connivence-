import Link from 'next/link';
import type { ReactNode } from 'react';

import InnerHero from '@/components/InnerHero';
import { getSiteSettings } from '@/lib/settings/queries';

/**
 * Shared shell for the legal pages (privacy, terms, cookies, California).
 *
 * The contact block reads the public contact details from site settings, so
 * the address shown here is the one set in Admin → Settings. Nothing is
 * hard-coded: an invented email on a privacy policy is worse than none.
 */

/** Bump when the wording of any legal page changes. */
export const LEGAL_LAST_UPDATED = 'December 14, 2026';

const linkClass = 'text-primary underline underline-offset-2 hover:opacity-80';

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="typography-h2 text-secondary mb-6">{title}</h2>
      <div className="typography-body text-gray-600 space-y-4">{children}</div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2">{children}</ul>;
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

/** "How to reach us" paragraph, driven by Admin → Settings. */
export async function LegalContact({ purpose }: { purpose: string }) {
  const { contactEmail, contactPhone } = await getSiteSettings();

  return (
    <>
      <p>
        {purpose}{' '}
        {contactEmail || contactPhone ? (
          <>
            Contact us
            {contactEmail && (
              <>
                {' '}
                by email at{' '}
                <a href={`mailto:${contactEmail}`} className={linkClass}>
                  {contactEmail}
                </a>
              </>
            )}
            {contactEmail && contactPhone && ' or'}
            {contactPhone && (
              <>
                {' '}
                by phone at{' '}
                <a
                  href={`tel:${contactPhone.replace(/[^\d+]/g, '')}`}
                  className={linkClass}
                >
                  {contactPhone}
                </a>
              </>
            )}
            .
          </>
        ) : (
          <>
            Reach us through our <LegalLink href="/contact">Contact page</LegalLink>, or
            ask the manager at any LaMa store and they will pass your request on.
          </>
        )}
      </p>
      <p>
        Tell us what you are asking for and give us enough detail to find your
        information, such as the name, email address and phone number you used.
      </p>
    </>
  );
}

export default function LegalPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <InnerHero title={title} subtitle={subtitle} imageAlt="LaMa food on orange" />
      <section className="section">
        <div className="container-standard">
          <div className="max-w-4xl mx-auto">
            <p className="typography-body-sm text-gray-500 mb-10">
              Last updated: {LEGAL_LAST_UPDATED}
            </p>
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
