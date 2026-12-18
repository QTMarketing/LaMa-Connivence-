import type { Metadata } from 'next';

/**
 * Internal design tool (banner directions, asset inventory). Not for the public index.
 *
 * noindex/nofollow on every page under this segment, inherited by child pages.
 * Deliberately NOT disallowed in robots.txt: a crawler blocked by robots.txt
 * never fetches the page, so it never sees this noindex, and a URL linked from
 * elsewhere can still be listed. These paths are also kept out of the sitemap.
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
