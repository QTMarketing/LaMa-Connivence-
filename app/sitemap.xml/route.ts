import { NextResponse } from 'next/server';

import { BLOG_PATH, blogPostPath } from '@/lib/blog/schema';
import { getPublishedBlogSlugs } from '@/lib/blog/queries';
import { PRODUCT_CATEGORIES } from '@/lib/products/categories';
import { getAllStores } from '@/lib/stores/queries';
import { SITE_URL, absoluteUrl } from '@/lib/seo/site';

interface SitemapUrl {
  loc: string;
  lastmod: Date;
  changefreq: string;
  priority: string;
  /** Google image sitemap extension; one entry per image on the page. */
  images?: Array<{ loc: string; title?: string }>;
}

/** Titles and image URLs can contain &, < or quotes, which break raw XML. */
function xml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderUrl({ loc, lastmod, changefreq, priority, images }: SitemapUrl) {
  return [
    '  <url>',
    `    <loc>${xml(loc)}</loc>`,
    `    <lastmod>${lastmod.toISOString().split('T')[0]}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    ...(images ?? []).flatMap((image) => [
      '    <image:image>',
      `      <image:loc>${xml(image.loc)}</image:loc>`,
      ...(image.title ? [`      <image:title>${xml(image.title)}</image:title>`] : []),
      '    </image:image>',
    ]),
    '  </url>',
  ].join('\n');
}

export async function GET() {
  const baseUrl = SITE_URL;
  const now = new Date();

  const urls: SitemapUrl[] = [
    { loc: baseUrl, lastmod: now, changefreq: 'daily', priority: '1.0' },
    { loc: `${baseUrl}/stores`, lastmod: now, changefreq: 'weekly', priority: '0.9' },
    { loc: `${baseUrl}/deals`, lastmod: now, changefreq: 'daily', priority: '0.9' },
    { loc: `${baseUrl}/drinks`, lastmod: now, changefreq: 'daily', priority: '0.8' },
    { loc: `${baseUrl}/products`, lastmod: now, changefreq: 'weekly', priority: '0.8' },
    { loc: `${baseUrl}/services`, lastmod: now, changefreq: 'monthly', priority: '0.7' },
    { loc: `${baseUrl}/rewards`, lastmod: now, changefreq: 'monthly', priority: '0.7' },
    { loc: `${baseUrl}/careers`, lastmod: now, changefreq: 'weekly', priority: '0.6' },
    { loc: `${baseUrl}/franchise`, lastmod: now, changefreq: 'monthly', priority: '0.6' },
    { loc: `${baseUrl}/about`, lastmod: now, changefreq: 'monthly', priority: '0.5' },
    { loc: `${baseUrl}/contact`, lastmod: now, changefreq: 'monthly', priority: '0.5' },
  ];

  for (const category of PRODUCT_CATEGORIES) {
    urls.push({
      loc: `${baseUrl}/products/${category.slug}`,
      lastmod: now,
      changefreq: 'weekly',
      priority: '0.7',
    });
  }

  // A failed query here would drop every dynamic URL from the sitemap, so each
  // section is isolated and the static pages always ship.
  try {
    const posts = await getPublishedBlogSlugs();

    // The index changes when a post does, so its lastmod is the newest post's,
    // not "now" (an always-fresh lastmod teaches crawlers to ignore it).
    const newest = posts.reduce<Date | null>(
      (latest, post) => (!latest || post.updatedAt > latest ? post.updatedAt : latest),
      null,
    );
    urls.push({
      loc: `${baseUrl}${BLOG_PATH}`,
      lastmod: newest ?? now,
      changefreq: 'daily',
      priority: '0.8',
    });
    urls.push({
      loc: `${baseUrl}/media`,
      lastmod: newest ?? now,
      changefreq: 'weekly',
      priority: '0.5',
    });

    for (const post of posts) {
      urls.push({
        loc: `${baseUrl}${blogPostPath(post.slug)}`,
        lastmod: post.updatedAt,
        changefreq: 'weekly',
        priority: '0.7',
        images: [{ loc: absoluteUrl(post.featuredImage), title: post.title }],
      });
    }
  } catch (error) {
    console.error('[sitemap] Could not list blog posts:', error);
    urls.push({ loc: `${baseUrl}${BLOG_PATH}`, lastmod: now, changefreq: 'daily', priority: '0.8' });
  }

  try {
    for (const store of await getAllStores()) {
      urls.push({
        loc: `${baseUrl}/stores/${store.id}`,
        lastmod: now,
        changefreq: 'monthly',
        priority: '0.6',
      });
    }
  } catch (error) {
    console.error('[sitemap] Could not list stores:', error);
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls.map(renderUrl),
    '</urlset>',
  ].join('\n');

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
