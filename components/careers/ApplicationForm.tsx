'use client';

import { useState } from 'react';
import { CheckCircle2, ChevronDown, Loader2, Paperclip, Send } from 'lucide-react';

import {
  CV_ACCEPT_ATTRIBUTE,
  MAX_CV_BYTES,
  MAX_CV_LABEL,
} from '@/lib/careers/upload';
import type { StoreOption } from '@/lib/careers/types';

interface ApplicationFormProps {
  /** Omitted for a general application not tied to a posting. */
  jobId?: string;
  jobTitle: string;
  /** Stores the candidate may choose (already filtered to job scope). */
  stores?: StoreOption[];
  /** From ?store= QR deep link. */
  initialStoreId?: number | null;
  /** When true, preferred store is required. */
  requireStore?: boolean;
  /** Popup and general applications: the person types the role. */
  askPosition?: boolean;
}

// The ring makes keyboard focus visible; a border colour change alone is too
// faint to find a focused field (DESIGN.md: orange is the focus/CTA strike).
const inputClass =
  'w-full rounded-md border border-[#E2E8F0] bg-white px-4 py-3 text-[#1A1A1A] transition-[border-color,box-shadow] focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/25';

/**
 * The browser-default select draws its own arrow, padding and background, and
 * they differ between Chrome, Safari and mobile. appearance-none drops all of
 * that so the field matches the text inputs; the chevron is drawn separately.
 * The option list itself stays native, which is the usable picker for ~96
 * stores on a phone.
 */
const selectClass =
  'w-full min-h-[48px] cursor-pointer appearance-none rounded-md border border-[#E2E8F0] bg-white py-3 pl-4 pr-11 transition-[border-color,box-shadow] hover:border-[#CBD5E0] focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/25 [&>option]:text-[#1A1A1A]';

const labelClass = 'mb-2 block text-sm font-semibold text-[#1A1A1A]';

export default function ApplicationForm({
  jobId,
  jobTitle,
  stores = [],
  initialStoreId = null,
  requireStore = false,
  askPosition = false,
}: ApplicationFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [sentTitle, setSentTitle] = useState(jobTitle);
  const [error, setError] = useState<string | null>(null);
  const [cvName, setCvName] = useState<string | null>(null);
  const [preferredStoreId, setPreferredStoreId] = useState<string>(
    initialStoreId && stores.some((s) => s.id === initialStoreId)
      ? String(initialStoreId)
      : stores.length === 1
        ? String(stores[0].id)
        : '',
  );

  const showStoreField = stores.length > 0;
  const storeRequired =
    requireStore || Boolean(initialStoreId) || stores.length === 1;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const cv = formData.get('cv');
    if (cv instanceof File && cv.size > 0 && cv.size > MAX_CV_BYTES) {
      setError(`Your CV must be under ${MAX_CV_LABEL}.`);
      return;
    }

    if (storeRequired && !preferredStoreId) {
      setError('Please choose the store you want to work at.');
      return;
    }

    const positionValue = formData.get('position');
    const typedPosition =
      typeof positionValue === 'string' ? positionValue.trim().slice(0, 200) : '';
    const resolvedTitle = askPosition ? typedPosition : jobTitle;
    if (!resolvedTitle) {
      setError('Tell us which position you want.');
      return;
    }

    if (jobId) formData.set('jobId', jobId);
    formData.set('jobTitle', resolvedTitle);
    setSentTitle(resolvedTitle);
    if (preferredStoreId) {
      formData.set('preferredStoreId', preferredStoreId);
    }

    setStatus('sending');

    try {
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(
          typeof data.error === 'string'
            ? data.error
            : 'We could not send your application. Please try again.',
        );
        setStatus('idle');
        return;
      }

      form.reset();
      setCvName(null);
      setPreferredStoreId(
        initialStoreId && stores.some((s) => s.id === initialStoreId)
          ? String(initialStoreId)
          : stores.length === 1
            ? String(stores[0].id)
            : '',
      );
      setStatus('sent');
    } catch (err) {
      console.error('Application submit failed:', err);
      setError(
        'We could not reach the server. Please check your connection and try again.',
      );
      setStatus('idle');
    }
  };

  if (status === 'sent') {
    return (
      <div
        className="rounded-md border border-[#E2E8F0] bg-white p-8 text-center"
        role="status"
      >
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6B35]">
          <CheckCircle2 size={24} className="text-[#1A1A1A]" />
        </span>
        <h3 className="typography-h4 mb-2 text-[#1A1A1A]">Application sent</h3>
        <p className="typography-body mx-auto max-w-md text-[#444444]">
          Thanks for applying for {sentTitle}. Our hiring team reviews every
          application and will get in touch if you are a fit.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-[#FF6B35] underline"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-md border border-[#E2E8F0] bg-white p-6 md:p-8"
      aria-label={askPosition ? 'Application form' : `Application form for ${jobTitle}`}
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name <span className="text-[#FF6B35]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone <span className="text-[#FF6B35]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            maxLength={40}
            autoComplete="tel"
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-[#FF6B35]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={inputClass}
          />
        </div>

        {askPosition && (
          <div className="md:col-span-2">
            <label htmlFor="position" className={labelClass}>
              Position <span className="text-[#FF6B35]">*</span>
            </label>
            <input
              id="position"
              name="position"
              type="text"
              required
              maxLength={200}
              placeholder="Store Associate, Shift Manager, or another role"
              autoComplete="organization-title"
              className={inputClass}
            />
          </div>
        )}

        {showStoreField && (
          <div className="md:col-span-2">
            <label htmlFor="preferredStoreId" className={labelClass}>
              Preferred store
              {storeRequired && <span className="text-[#FF6B35]"> *</span>}
            </label>
            <div className="relative">
              <select
                id="preferredStoreId"
                name="preferredStoreId"
                value={preferredStoreId}
                onChange={(e) => setPreferredStoreId(e.target.value)}
                required={storeRequired}
                // Grey while the placeholder is showing, ink once a store is chosen.
                className={`${selectClass} ${preferredStoreId ? 'text-[#1A1A1A]' : 'text-[#4A5568]'}`}
              >
                <option value="">
                  {storeRequired ? 'Select a store' : 'Any / not sure yet'}
                </option>
                {stores.map((store) => (
                  <option key={store.id} value={store.id}>
                    {store.name}
                    {store.city || store.state
                      ? ` — ${[store.city, store.state].filter(Boolean).join(', ')}`
                      : ''}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                aria-hidden
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#4A5568]"
              />
            </div>
            {initialStoreId && preferredStoreId === String(initialStoreId) && (
              <p className="mt-2 text-xs text-[#4A5568]">
                Pre-selected from the store QR code you scanned.
              </p>
            )}
          </div>
        )}

        <div className="md:col-span-2">
          <label htmlFor="coverLetter" className={labelClass}>
            Why do you want this job?
          </label>
          <textarea
            id="coverLetter"
            name="coverLetter"
            rows={5}
            maxLength={4000}
            placeholder="Tell us about your availability and any experience you have. Optional."
            className={`${inputClass} resize-y`}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="cv" className={labelClass}>
            CV or resume
          </label>
          <label
            htmlFor="cv"
            className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-[#E2E8F0] bg-[#F7F7F7] px-4 py-4 transition-colors hover:border-[#FF6B35]"
          >
            <Paperclip size={18} className="shrink-0 text-[#4A5568]" />
            <span className="typography-body text-[#444444]">
              {cvName ?? `PDF, DOC or DOCX, up to ${MAX_CV_LABEL}`}
            </span>
          </label>
          <input
            id="cv"
            name="cv"
            type="file"
            accept={CV_ACCEPT_ATTRIBUTE}
            className="sr-only"
            onChange={(e) => setCvName(e.target.files?.[0]?.name ?? null)}
          />
          <p className="mt-2 text-xs text-[#4A5568]">
            Optional, but it helps us move faster.
          </p>
        </div>
      </div>

      {error && (
        <div
          className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary mt-6 gap-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending
          </>
        ) : (
          <>
            <Send size={18} />
            Submit application
          </>
        )}
      </button>

      <p className="mt-4 text-xs text-[#4A5568]">
        We use your details only to consider you for work at LaMa Convenience.
      </p>
    </form>
  );
}
