import { and, asc, desc, eq, inArray, ne } from 'drizzle-orm';

import { BLOG_SEED, RETIRED_PLACEHOLDER_SLUGS } from '@/lib/blogData';
import { getDb } from '@/lib/db/client';
import { publicRead } from '@/lib/db/fallback';
import {
  blogTags,
  blogs,
  categories,
  tags,
  type Blog,
  type Category,
  type Tag,
} from '@/lib/db/schema';

import {
  BLOG_COVER_FALLBACK,
  type BlogEditView,
  type BlogSummary,
  type BlogView,
  type TaxonomyTerm,
} from './types';

type TagsByBlog = Map<string, TaxonomyTerm[]>;

/**
 * One query for the tags of a set of posts, rather than one per post. Called
 * with an empty list it skips the round trip entirely.
 */
async function loadTags(blogIds: string[]): Promise<TagsByBlog> {
  const byBlog: TagsByBlog = new Map();
  if (blogIds.length === 0) return byBlog;

  const rows = await getDb()
    .select({
      blogId: blogTags.blogId,
      id: tags.id,
      name: tags.name,
      slug: tags.slug,
    })
    .from(blogTags)
    .innerJoin(tags, eq(blogTags.tagId, tags.id))
    .where(inArray(blogTags.blogId, blogIds))
    .orderBy(asc(tags.name));

  for (const row of rows) {
    const list = byBlog.get(row.blogId) ?? [];
    list.push({ id: row.id, name: row.name, slug: row.slug });
    byBlog.set(row.blogId, list);
  }

  return byBlog;
}

function toTerm(row: Pick<Category | Tag, 'id' | 'name' | 'slug'>): TaxonomyTerm {
  return { id: row.id, name: row.name, slug: row.slug };
}

function toBlogView(
  row: Blog,
  category: Category | null,
  postTags: TaxonomyTerm[],
): BlogView {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? '',
    content: row.content,
    featuredImage: row.featuredImage || BLOG_COVER_FALLBACK,
    author: row.author,
    // Drafts have no publish date; fall back to when the row was created so
    // the editor never has to render an empty date.
    publishedAt: (row.publishedAt ?? row.createdAt).toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    category: category ? toTerm(category) : null,
    tags: postTags,
  };
}

function toBlogEditView(
  row: Blog,
  category: Category | null,
  postTags: TaxonomyTerm[],
): BlogEditView {
  return {
    ...toBlogView(row, category, postTags),
    // The editor needs the raw value, not the cover fallback.
    featuredImage: row.featuredImage ?? '',
    status: row.status,
    seoTitle: row.seoTitle ?? '',
    seoDescription: row.seoDescription ?? '',
    focusKeyword: row.focusKeyword ?? '',
    canonicalUrl: row.canonicalUrl ?? '',
    ogTitle: row.ogTitle ?? '',
    ogDescription: row.ogDescription ?? '',
    ogImage: row.ogImage ?? '',
    twitterTitle: row.twitterTitle ?? '',
    twitterDescription: row.twitterDescription ?? '',
    twitterImage: row.twitterImage ?? '',
    robotsIndex: row.robotsIndex,
    robotsFollow: row.robotsFollow,
    robotsNoArchive: row.robotsNoArchive,
    robotsNoSnippet: row.robotsNoSnippet,
    wordCount: row.wordCount,
    categoryId: row.categoryId,
    updatedAt: row.updatedAt.toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Public reads
// ---------------------------------------------------------------------------

const RETIRED = new Set(RETIRED_PLACEHOLDER_SLUGS);

/** ISO 8601 strings from toISOString() sort correctly as text. */
function newestFirst(a: { publishedAt: string }, b: { publishedAt: string }) {
  return b.publishedAt.localeCompare(a.publishedAt);
}

/**
 * Database posts plus the posts that ship with the code (lib/blogData.ts),
 * newest first. Retired placeholders are dropped; on a slug clash the
 * database row wins, so admin edits take over from the code copy.
 */
export function withCodePosts(dbPosts: BlogView[]): BlogView[] {
  const live = dbPosts.filter((post) => !RETIRED.has(post.slug));
  const slugs = new Set(live.map((post) => post.slug));
  return [...live, ...BLOG_SEED.filter((post) => !slugs.has(post.slug))].sort(newestFirst);
}

/**
 * Published posts, newest first. 'scheduled' is excluded: nothing promotes a
 * scheduled post yet, so treating it as live would publish it early.
 */
export async function getPublishedBlogs(limit?: number): Promise<BlogView[]> {
  const dbPosts = await publicRead(
    'getPublishedBlogs',
    async () => {
      const rows = await getDb()
        .select({ blog: blogs, category: categories })
        .from(blogs)
        .leftJoin(categories, eq(blogs.categoryId, categories.id))
        .where(eq(blogs.status, 'published'))
        .orderBy(desc(blogs.publishedAt))
        // Headroom for retired placeholders, which are filtered out below.
        .limit((limit ?? 100) + RETIRED.size);

      const tagsByBlog = await loadTags(rows.map((row) => row.blog.id));

      return rows.map((row) =>
        toBlogView(row.blog, row.category, tagsByBlog.get(row.blog.id) ?? []),
      );
    },
    [],
  );

  return withCodePosts(dbPosts).slice(0, limit ?? 100);
}

export async function getPublishedBlogBySlug(
  slug: string,
): Promise<BlogView | null> {
  if (RETIRED.has(slug)) return null;

  const dbPost = await publicRead(
    `getPublishedBlogBySlug(${slug})`,
    async () => {
      const [row] = await getDb()
        .select({ blog: blogs, category: categories })
        .from(blogs)
        .leftJoin(categories, eq(blogs.categoryId, categories.id))
        .where(and(eq(blogs.slug, slug), eq(blogs.status, 'published')))
        .limit(1);

      if (!row) return null;

      const tagsByBlog = await loadTags([row.blog.id]);
      return toBlogView(
        row.blog,
        row.category,
        tagsByBlog.get(row.blog.id) ?? [],
      );
    },
    null,
  );

  return dbPost ?? BLOG_SEED.find((post) => post.slug === slug) ?? null;
}

export async function getRelatedBlogs(
  slug: string,
  limit = 3,
): Promise<BlogView[]> {
  const posts = await getPublishedBlogs();
  return posts.filter((post) => post.slug !== slug).slice(0, limit);
}

/**
 * Slugs, timestamps and cover images for the sitemap. Posts set to noindex in
 * the editor are left out: listing a URL in the sitemap while the page says
 * "noindex" sends search engines contradictory signals.
 */
export async function getPublishedBlogSlugs(): Promise<
  Array<{ slug: string; title: string; updatedAt: Date; featuredImage: string }>
> {
  const dbRows = await publicRead(
    'getPublishedBlogSlugs',
    async () => {
      const rows = await getDb()
        .select({
          slug: blogs.slug,
          title: blogs.title,
          updatedAt: blogs.updatedAt,
          featuredImage: blogs.featuredImage,
        })
        .from(blogs)
        .where(and(eq(blogs.status, 'published'), eq(blogs.robotsIndex, true)))
        .orderBy(desc(blogs.publishedAt));

      return rows.map((row) => ({
        ...row,
        featuredImage: row.featuredImage || BLOG_COVER_FALLBACK,
      }));
    },
    [],
  );

  const live = dbRows.filter((row) => !RETIRED.has(row.slug));
  const slugs = new Set(live.map((row) => row.slug));
  return [
    ...live,
    ...BLOG_SEED.filter((post) => !slugs.has(post.slug)).map((post) => ({
      slug: post.slug,
      title: post.title,
      updatedAt: new Date(post.updatedAt ?? post.publishedAt),
      featuredImage: post.featuredImage,
    })),
  ];
}

// ---------------------------------------------------------------------------
// Admin reads — allowed to throw, so nobody edits stale seed data
// ---------------------------------------------------------------------------

/** Trashed posts are excluded unless asked for. */
export async function listBlogs(includeTrash = false): Promise<BlogSummary[]> {
  const query = getDb()
    .select({
      id: blogs.id,
      slug: blogs.slug,
      title: blogs.title,
      status: blogs.status,
      author: blogs.author,
      publishedAt: blogs.publishedAt,
      updatedAt: blogs.updatedAt,
      wordCount: blogs.wordCount,
      categoryName: categories.name,
    })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .orderBy(desc(blogs.updatedAt));

  const rows = includeTrash
    ? await query
    : await query.where(ne(blogs.status, 'trash'));

  return rows.map((row) => ({
    ...row,
    publishedAt: row.publishedAt?.toISOString() ?? null,
    updatedAt: row.updatedAt.toISOString(),
  }));
}

export async function getBlogById(id: string): Promise<BlogEditView | null> {
  const [row] = await getDb()
    .select({ blog: blogs, category: categories })
    .from(blogs)
    .leftJoin(categories, eq(blogs.categoryId, categories.id))
    .where(eq(blogs.id, id))
    .limit(1);

  if (!row) return null;

  const tagsByBlog = await loadTags([row.blog.id]);
  return toBlogEditView(
    row.blog,
    row.category,
    tagsByBlog.get(row.blog.id) ?? [],
  );
}

export async function getTaxonomy(): Promise<{
  categories: TaxonomyTerm[];
  tags: TaxonomyTerm[];
}> {
  const db = getDb();
  const [categoryRows, tagRows] = await Promise.all([
    db
      .select({ id: categories.id, name: categories.name, slug: categories.slug })
      .from(categories)
      .orderBy(asc(categories.name)),
    db
      .select({ id: tags.id, name: tags.name, slug: tags.slug })
      .from(tags)
      .orderBy(asc(tags.name)),
  ]);

  return { categories: categoryRows, tags: tagRows };
}

/** Replaces a post's tag set. Deleting then inserting keeps this idempotent. */
export async function setBlogTags(blogId: string, tagIds: string[]) {
  const db = getDb();
  await db.delete(blogTags).where(eq(blogTags.blogId, blogId));

  if (tagIds.length > 0) {
    await db
      .insert(blogTags)
      .values(tagIds.map((tagId) => ({ blogId, tagId })))
      .onConflictDoNothing();
  }
}
