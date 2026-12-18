import type { Metadata } from 'next';

import { ORG_ID, WEBSITE_ID, organizationRef } from './organization';
import { SITE_NAME, absoluteUrl } from './site';

/**
 * Generic schema.org builders for the site's ordinary pages. Specialised pages
 * (blog, stores) have their own modules but share breadcrumbList from here.
 *
 * Only facts already on the page go into the markup. In particular there is no
 * Product/Offer markup for deals, drinks or products: prices can vary by store
 * and product photos are stock (PLACEHOLDERS.md §6), so those pages get plain
 * ItemLists of names and links instead.
 */

export type Crumb = { name: string; path: string };

const HOME: Crumb = { name: 'Home', path: '/' };

export function breadcrumbList(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type PageType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'
  | 'FAQPage';

interface PageInput {
  type?: PageType;
  name: string;
  description?: string;
  path: string;
  /** Crumbs after Home; the page itself should be the last one. */
  crumbs: Crumb[];
}

function webPage({ type = 'WebPage', name, description, path }: PageInput) {
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
  };
}

/** A page entity plus its breadcrumb trail. The common case. */
export function pageJsonLd(input: PageInput, extra: Record<string, unknown> = {}) {
  return [{ ...webPage(input), ...extra }, breadcrumbList([HOME, ...input.crumbs])];
}

/** ItemList for listing pages. Items without a path are listed by name only. */
export function itemList(items: Array<{ name: string; path?: string }>) {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.path ? absoluteUrl(item.path) : undefined,
    })),
  };
}

/** FAQPage main entity from the admin-edited FAQ rows. */
export function faqEntities(faqs: Array<{ question: string; answer: string }>) {
  return faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  }));
}

/** Canonical + Open Graph for a page, so every page names its own URL. */
export function pageMetadata(
  title: string,
  description: string | undefined,
  path: string,
): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName: SITE_NAME, title, description },
  };
}

// ---------------------------------------------------------------------------
// JobPosting
// ---------------------------------------------------------------------------

const EMPLOYMENT_TYPE: Record<string, string[]> = {
  'Full-time': ['FULL_TIME'],
  'Part-time': ['PART_TIME'],
  'Full-time / Part-time': ['FULL_TIME', 'PART_TIME'],
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

interface JobInput {
  slug: string;
  title: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  employmentType: string;
  postedAt: string;
  status: string;
  department: string;
}

/**
 * Google JobPosting. jobLocation lists each distinct city the job can be
 * worked in, from the stores eligible for it. baseSalary is omitted: payRange
 * is free text and null unless confirmed, and a guessed salary is the worst
 * thing to put in a job listing. validThrough is omitted because jobs carry no
 * closing date. Closed jobs, and jobs with no known location, get no
 * JobPosting at all: Google rejects a posting without jobLocation.
 */
export function jobPostingJsonLd(
  job: JobInput,
  stores: Array<{ city: string | null; state: string | null }>,
) {
  if (job.status !== 'open') return null;

  const places = new Map<string, { city: string; state: string }>();
  for (const store of stores) {
    if (!store.city && !store.state) continue;
    const key = `${store.city ?? ''}|${store.state ?? ''}`;
    places.set(key, { city: store.city ?? '', state: store.state ?? '' });
  }
  if (places.size === 0) return null;

  const description = [
    `<p>${escapeHtml(job.summary)}</p>`,
    job.responsibilities.length
      ? `<p><strong>What you will do</strong></p><ul>${job.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>`
      : '',
    job.requirements.length
      ? `<p><strong>What you need</strong></p><ul>${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>`
      : '',
  ].join('');

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    '@id': `${absoluteUrl(`/careers/${job.slug}`)}#job`,
    url: absoluteUrl(`/careers/${job.slug}`),
    title: job.title,
    description,
    datePosted: job.postedAt,
    employmentType: EMPLOYMENT_TYPE[job.employmentType] ?? undefined,
    occupationalCategory: job.department || undefined,
    hiringOrganization: organizationRef(),
    jobLocation: [...places.values()].map((place) => ({
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: place.city || undefined,
        addressRegion: place.state || undefined,
        addressCountry: 'US',
      },
    })),
    directApply: true,
  };
}
