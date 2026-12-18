import type { Metadata } from 'next';

/**
 * Admin is a private, signed-in tool: no JSON-LD here on purpose (structured
 * data describes public content to search engines; it has no use behind a
 * login), and noindex/nofollow on every admin page.
 *
 * Every admin route except /admin/login redirects to the login when signed
 * out (proxy.ts), so the login page is the one admin URL a crawler can reach,
 * and the one this tag mostly protects.
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
