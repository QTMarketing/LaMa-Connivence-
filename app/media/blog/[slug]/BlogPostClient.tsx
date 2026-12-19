'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';

import BlogCard, { BlogMeta, CategoryPill } from '@/components/blog/BlogCard';
import SocialShare from '@/components/SocialShare';
import type { BlogView } from '@/lib/blog/types';

interface Props {
  post: BlogView;
  /** Already sanitised on the server. */
  safeContent: string;
  related: BlogView[];
}

export default function BlogPostClient({ post, safeContent, related }: Props) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const url = `/media/blog/${post.slug}`;

  return (
    <div className="min-h-screen bg-white">
      {/* Reading progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[#FF6B35]"
        style={{ scaleX: progress }}
      />

      <article>
        {/* Header */}
        <header className="bg-[#FAFAF5] pb-24 pt-6 md:pb-32 md:pt-8">
          <div className="container-standard px-4 md:px-6">
            <nav
              aria-label="Breadcrumb"
              className="typography-caption mb-8 flex flex-wrap items-center gap-1 text-[#4A5568] md:mb-12"
            >
              <Link href="/" className="hover:text-[#E55A2B]">Home</Link>
              <ChevronRight size={14} aria-hidden />
              <Link href="/media/blog" className="hover:text-[#E55A2B]">Blog</Link>
              {post.category && (
                <>
                  <ChevronRight size={14} aria-hidden />
                  <span className="text-[#1A1A1A]">{post.category.name}</span>
                </>
              )}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center"
            >
              {post.category && <CategoryPill name={post.category.name} />}
              <h1 className="typography-h1 text-[#1A1A1A]">{post.title}</h1>
              {post.excerpt && (
                <p className="typography-body-lg max-w-2xl text-[#444444]">{post.excerpt}</p>
              )}
              <div className="mt-1 flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1A1A] text-sm font-bold text-white"
                >
                  {post.author.trim().charAt(0).toUpperCase() || 'L'}
                </span>
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#1A1A1A]">{post.author}</p>
                  <BlogMeta post={post} />
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Cover overlaps the header field */}
        <div className="container-standard -mt-16 px-4 md:-mt-24 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-[6px] bg-[#F1F1F1] shadow-[0_12px_28px_rgba(26,26,26,0.12)]"
          >
            <Image
              src={post.featuredImage}
              alt={post.featuredImageAlt ?? post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </motion.div>
        </div>

        {/* Body with a sticky share rail on desktop */}
        <div className="container-standard px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-12">
            <aside className="hidden lg:block">
              <div className="sticky top-28 flex flex-col gap-6">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#4A5568]">
                    Share
                  </p>
                  <SocialShare url={url} title={post.title} description={post.excerpt} />
                </div>
                <Link
                  href="/media/blog"
                  className="typography-body-sm inline-flex items-center gap-2 font-semibold text-[#1A1A1A] hover:text-[#E55A2B]"
                >
                  <ArrowLeft size={16} />
                  All posts
                </Link>
              </div>
            </aside>

            <div className="min-w-0 max-w-[720px]">
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: safeContent }}
              />

              <footer className="mt-12 flex flex-col gap-6 border-t border-[#E2E8F0] pt-8">
                {post.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2" aria-label="Tags">
                    {post.tags.map((tag) => (
                      <li
                        key={tag.id}
                        className="typography-body-sm rounded-full bg-[#F7F7F7] px-3 py-1 text-[#444444]"
                      >
                        #{tag.name}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4 lg:hidden">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#1A1A1A]">Share</span>
                    <SocialShare url={url} title={post.title} description={post.excerpt} />
                  </div>
                  <Link
                    href="/media/blog"
                    className="typography-body-sm inline-flex items-center gap-2 font-semibold text-[#1A1A1A] hover:text-[#E55A2B]"
                  >
                    <ArrowLeft size={16} />
                    All posts
                  </Link>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bg-[#F7F7F7]">
          <div className="container-standard px-4 md:px-6">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="typography-h2 text-[#1A1A1A]">Keep reading</h2>
              <Link
                href="/media/blog"
                className="typography-body-sm hidden items-center gap-2 font-semibold text-[#1A1A1A] hover:text-[#E55A2B] sm:inline-flex"
              >
                View all posts
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {related.map((item) => (
                <BlogCard
                  key={item.id}
                  post={item}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
