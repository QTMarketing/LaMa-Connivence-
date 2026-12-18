import { organizationRef } from '@/lib/seo/organization';
import { SITE_URL, absoluteUrl } from '@/lib/seo/site';

import { countWords, type BlogView } from './types';

/**
 * schema.org builders for the blog. Validate output with
 * https://validator.schema.org/ or Google's Rich Results Test.
 */

export const BLOG_PATH = '/media/blog';
export const BLOG_NAME = 'The LaMa Blog';
export const BLOG_DESCRIPTION =
  'Store openings, coffee guides, community work and new arrivals from LaMa Convenience.';

export function blogPostPath(slug: string): string {
  return `${BLOG_PATH}/${slug}`;
}

const BLOG_ID = `${SITE_URL}${BLOG_PATH}#blog`;

/** Same Organization @id as the home page, so both name one publisher. */
const publisher = organizationRef;

/** Posts bylined to the company are an Organization, anyone else a Person. */
function author(name: string) {
  return /quick\s*track|lama/i.test(name)
    ? { '@type': 'Organization', name, url: SITE_URL }
    : { '@type': 'Person', name };
}

/**
 * External links in the body are the post's press sources; schema.org's
 * `citation` is the property for works a CreativeWork cites.
 */
function citations(html: string): string[] {
  const urls = new Set<string>();
  for (const match of html.matchAll(/href="(https?:\/\/[^"]+)"/gi)) {
    const url = match[1];
    if (!url.startsWith(SITE_URL)) urls.add(url);
  }
  return [...urls];
}

function breadcrumbs(items: Array<{ name: string; path: string }>) {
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

/** Summary entry used inside the Blog listing. */
function postSummary(post: BlogView) {
  return {
    '@type': 'BlogPosting',
    '@id': `${absoluteUrl(blogPostPath(post.slug))}#article`,
    headline: post.title,
    description: post.excerpt || undefined,
    url: absoluteUrl(blogPostPath(post.slug)),
    image: absoluteUrl(post.featuredImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: author(post.author),
  };
}

/** /media/blog: the Blog with its posts, plus breadcrumbs. */
export function blogIndexJsonLd(posts: BlogView[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': BLOG_ID,
      name: BLOG_NAME,
      description: BLOG_DESCRIPTION,
      url: absoluteUrl(BLOG_PATH),
      inLanguage: 'en-US',
      publisher: publisher(),
      blogPost: posts.map(postSummary),
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: BLOG_PATH },
    ]),
  ];
}

/** /media/blog/[slug]: the full BlogPosting, plus breadcrumbs. */
export function blogPostJsonLd(post: BlogView) {
  const url = absoluteUrl(blogPostPath(post.slug));
  const cited = citations(post.content);

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      url,
      headline: post.title,
      description: post.excerpt || undefined,
      image: [absoluteUrl(post.featuredImage)],
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      author: author(post.author),
      publisher: publisher(),
      isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: BLOG_NAME },
      inLanguage: 'en-US',
      wordCount: countWords(post.content),
      articleSection: post.category?.name,
      keywords: post.tags.length ? post.tags.map((t) => t.name).join(', ') : undefined,
      citation: cited.length ? cited : undefined,
    },
    breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: BLOG_PATH },
      { name: post.title, path: blogPostPath(post.slug) },
    ]),
  ];
}
