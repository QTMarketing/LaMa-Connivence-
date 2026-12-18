import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';

import ApplicationForm from '@/components/careers/ApplicationForm';
import JsonLd from '@/components/JsonLd';
import { breadcrumbList, jobPostingJsonLd, pageMetadata } from '@/lib/seo/pages';
import { getAllStores } from '@/lib/stores/queries';
import {
  getEligibleStoresForJob,
  getPublicJobBySlug,
} from '@/lib/careers/queries';

interface JobPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ store?: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getPublicJobBySlug(slug);

  if (!job) {
    return { title: 'Job not found | LaMa Convenience' };
  }

  return pageMetadata(
    `${job.title} | Careers at LaMa Convenience`,
    job.summary,
    `/careers/${job.slug}`,
  );
}

export default async function JobPage({ params, searchParams }: JobPageProps) {
  const { slug } = await params;
  const { store: storeParam } = await searchParams;
  const job = await getPublicJobBySlug(slug);

  if (!job) notFound();

  const eligibleStores = await getEligibleStoresForJob(job);
  const parsedStoreId = storeParam ? Number.parseInt(storeParam, 10) : NaN;
  const initialStoreId =
    Number.isInteger(parsedStoreId) &&
    eligibleStores.some((s) => s.id === parsedStoreId)
      ? parsedStoreId
      : null;

  const meta = [
    job.department,
    job.location,
    job.employmentType,
    job.payRange,
  ].filter(Boolean) as string[];

  // A chain-wide job is open at every store. When the careers store query has
  // nothing (no database), fall back to the store list, which has seed data.
  const jobPlaces =
    eligibleStores.length === 0 && job.locationScope === 'chain'
      ? (await getAllStores()).map((s) => ({ city: s.city || null, state: s.state || null }))
      : eligibleStores;
  const jobPosting = jobPostingJsonLd(job, jobPlaces);
  const crumbs = breadcrumbList([
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: job.title, path: `/careers/${job.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={jobPosting ? [jobPosting, crumbs] : [crumbs]} />
      <section className="border-b border-[#E2E8F0] bg-[#FFF6EC] px-4 py-10 md:px-6 md:py-14">
        <div className="container-standard">
          <Link
            href="/careers"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4A5568] transition-colors hover:text-[#FF6B35]"
          >
            <ArrowLeft size={16} />
            All open roles
          </Link>

          <h1 className="typography-h1 mb-4 max-w-3xl text-[#1A1A1A]">
            {job.title}
          </h1>

          <div className="mb-5 flex flex-wrap items-center gap-2">
            {meta.map((item) => (
              <span
                key={item}
                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4A5568]"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="typography-body-lg max-w-3xl text-[#444444]">
            {job.summary}
          </p>
        </div>
      </section>

      <section className="px-4 py-12 md:px-6 md:py-16">
        <div className="container-standard">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div className="space-y-10">
              {job.responsibilities.length > 0 && (
                <div>
                  <h2 className="typography-h3 mb-5 text-[#1A1A1A]">
                    What you will do
                  </h2>
                  <ul className="space-y-3">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B35]">
                          <Check size={12} className="text-[#1A1A1A]" />
                        </span>
                        <span className="typography-body text-[#444444]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements.length > 0 && (
                <div>
                  <h2 className="typography-h3 mb-5 text-[#1A1A1A]">
                    What you need
                  </h2>
                  <ul className="space-y-3">
                    {job.requirements.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6B35]">
                          <Check size={12} className="text-[#1A1A1A]" />
                        </span>
                        <span className="typography-body text-[#444444]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!job.payRange && (
                <p className="typography-body rounded-md border border-[#E2E8F0] bg-[#F7F7F7] p-5 text-[#444444]">
                  Pay and exact hours are confirmed with the store manager
                  during the interview.
                </p>
              )}
            </div>

            <div id="apply" className="scroll-mt-24">
              <h2 className="typography-h3 mb-5 text-[#1A1A1A]">
                Apply for this role
              </h2>
              <ApplicationForm
                jobId={job.id}
                jobTitle={job.title}
                stores={eligibleStores}
                initialStoreId={initialStoreId}
                requireStore={
                  job.locationScope !== 'chain' || Boolean(initialStoreId)
                }
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
