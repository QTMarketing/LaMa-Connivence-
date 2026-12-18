'use client';

import { BookOpen, MapPin, Tag } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileStickyCTA() {
  const pathname = usePathname();
  const onBlog = pathname?.startsWith('/media/blog');

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-lg">
      {/* .btn-* padding is unlayered CSS, so it beats plain px-* utilities;
          !px-3 is what actually narrows the pills to fit three items at 360px. */}
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        {/* Compact icon + label so the two primary CTAs keep their width. */}
        <Link
          href="/media/blog"
          aria-current={onBlog ? 'page' : undefined}
          className="flex min-h-[44px] shrink-0 flex-col items-center justify-center gap-0.5 px-1"
          style={{ color: onBlog ? '#FF6B35' : '#1A1A1A' }}
        >
          <BookOpen size={20} />
          <span className="text-[11px] font-semibold leading-none">Blog</span>
        </Link>
        <Link
          href="/stores"
          className="btn-secondary flex min-w-0 flex-1 items-center justify-center gap-2 !px-3 py-3"
        >
          <MapPin size={18} className="text-primary" />
          <span className="typography-body-sm whitespace-nowrap font-semibold text-gray-900">Find Store</span>
        </Link>
        <Link
          href="/deals"
          className="btn-primary flex min-w-0 flex-1 items-center justify-center gap-2 !px-3 py-3"
        >
          <Tag size={18} />
          <span className="typography-body-sm whitespace-nowrap font-semibold">View Deals</span>
        </Link>
      </div>
    </div>
  );
}
