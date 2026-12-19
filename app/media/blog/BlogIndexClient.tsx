'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, User } from 'lucide-react';

import BlogCard, { BlogMeta, CategoryPill } from '@/components/blog/BlogCard';
import type { BlogView } from '@/lib/blog/types';

const PAGE_SIZE = 9;
const ALL = 'all';

export default function BlogIndexClient({ posts }: { posts: BlogView[] }) {
  const [category, setCategory] = useState<string>(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Only categories that actually have published posts get a chip.
  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const post of posts) {
      if (post.category) seen.set(post.category.slug, post.category.name);
    }
    return [...seen].map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  if (posts.length === 0) {
    return (
      <section className="section">
        <div className="container-standard px-4 md:px-6">
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-[6px] border border-dashed border-[#E2E8F0] bg-[#FAFAF5] px-6 py-16 text-center">
            <BookOpen size={32} className="text-[#FF6B35]" aria-hidden />
            <h2 className="typography-h3 text-[#1A1A1A]">Stories are on the way</h2>
            <p className="typography-body text-[#444444]">
              We haven&apos;t published anything yet. Check back soon for store news,
              coffee guides and community stories.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const showFeatured = category === ALL;
  const [featured, ...rest] = posts;
  const filtered =
    category === ALL ? rest : posts.filter((p) => p.category?.slug === category);
  const shown = filtered.slice(0, visible);

  const selectCategory = (slug: string) => {
    setCategory(slug);
    setVisible(PAGE_SIZE);
  };

  return (
    <>
      {/* Featured — the newest post gets the full-width slot. */}
      {showFeatured && featured && (
        <section className="bg-white pt-12 md:pt-16">
          <div className="container-standard px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href={`/media/blog/${featured.slug}`}
                className="card group grid overflow-hidden transition-shadow duration-300 hover:shadow-xl lg:grid-cols-[1.35fr_1fr]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAFAF5] lg:aspect-auto lg:min-h-[420px]">
                  <Image
                    src={featured.featuredImage}
                    alt={featured.featuredImageAlt ?? featured.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#1A1A1A] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    Latest
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
                  {featured.category && <CategoryPill name={featured.category.name} />}
                  <h2 className="typography-h2 text-[#1A1A1A] transition-colors group-hover:text-[#E55A2B]">
                    {featured.title}
                  </h2>
                  {featured.excerpt && (
                    <p className="typography-body-lg line-clamp-4 text-[#444444]">
                      {featured.excerpt}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="typography-caption inline-flex items-center gap-1 font-semibold text-[#1A1A1A]">
                      <User size={13} aria-hidden />
                      {featured.author}
                    </span>
                    <BlogMeta post={featured} />
                  </div>
                  <span className="btn-primary mt-2 inline-flex w-fit items-center gap-2">
                    Read the story
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Latest stories + category filter */}
      <section className="section">
        <div className="container-standard px-4 md:px-6">
          <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="typography-h2 text-[#1A1A1A]">
                {category === ALL
                  ? 'Latest stories'
                  : categories.find((c) => c.slug === category)?.name}
              </h2>
              <p className="typography-body mt-2 text-[#4A5568]">
                {filtered.length + (showFeatured ? 1 : 0)}{' '}
                {filtered.length + (showFeatured ? 1 : 0) === 1 ? 'post' : 'posts'}
              </p>
            </div>

            {categories.length > 0 && (
              <nav
                aria-label="Filter posts by category"
                className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 scrollbar-hide md:mx-0 md:flex-wrap md:px-0"
              >
                {[{ slug: ALL, name: 'All' }, ...categories].map((c) => {
                  const active = category === c.slug;
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectCategory(c.slug)}
                      className={`min-h-[44px] shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#1A1A1A] hover:border-[#1A1A1A]'
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </nav>
            )}
          </div>

          {shown.length === 0 ? (
            <p className="typography-body-lg text-[#4A5568]">
              {showFeatured
                ? 'More stories coming soon.'
                : 'No posts in this category yet.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              {shown.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: Math.min((index % PAGE_SIZE) * 0.06, 0.4) }}
                  className="h-full"
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </div>
          )}

          {filtered.length > visible && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="btn-secondary inline-flex items-center gap-2"
              >
                Load more posts
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
