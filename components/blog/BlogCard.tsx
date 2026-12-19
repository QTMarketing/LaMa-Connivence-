'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

import { formatBlogDate, readingMinutes, type BlogView } from '@/lib/blog/types';

/** Date · reading time, shared by every blog surface so they never drift. */
export function BlogMeta({
  post,
  className = '',
}: {
  post: BlogView;
  className?: string;
}) {
  return (
    <div
      className={`typography-caption flex flex-wrap items-center gap-x-2 gap-y-1 text-[#4A5568] ${className}`}
    >
      <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1">
        <Clock size={13} aria-hidden />
        {readingMinutes(post.content)} min read
      </span>
    </div>
  );
}

/** Orange-outline pill. Orange is a strike, not a field (DESIGN.md). */
export function CategoryPill({ name }: { name: string }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#C4471A]">
      {name}
    </span>
  );
}

/** Standard grid card: image, category, title, excerpt, meta. */
export default function BlogCard({
  post,
  sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
}: {
  post: BlogView;
  sizes?: string;
}) {
  return (
    <Link
      href={`/media/blog/${post.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] w-full flex-shrink-0 overflow-hidden bg-[#FAFAF5]">
        <Image
          src={post.featuredImage}
          alt={post.featuredImageAlt ?? post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes={sizes}
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.category && <CategoryPill name={post.category.name} />}
        <h3 className="line-clamp-2 text-xl font-bold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#E55A2B]">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="typography-body-sm line-clamp-3 text-[#444444]">{post.excerpt}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
          <BlogMeta post={post} />
          <ArrowRight
            size={18}
            aria-hidden
            className="shrink-0 text-[#FF6B35] transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
