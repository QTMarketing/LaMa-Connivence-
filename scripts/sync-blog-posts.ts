/**
 * Puts the sourced blog posts into the database and retires the old
 * placeholder posts.
 *
 * Why this exists: when DATABASE_URL is set, the blog reads Postgres, not
 * lib/blogData.ts. The seeder only inserts posts into an EMPTY blogs table, so
 * a database seeded earlier still holds the four placeholder posts
 * ("Grand Opening in Downtown", ...) and never receives the new ones.
 *
 * Dry run by default — prints what it would do and writes nothing:
 *   npm run db:sync-blog
 * Apply:
 *   npm run db:sync-blog -- --apply
 *
 * Safe to run more than once:
 * - Placeholders are set to status 'trash', not deleted, so they can be
 *   restored from Admin → Blog. A row is only trashed when BOTH its id and its
 *   slug match the original placeholder, so a post an editor reused is left alone.
 * - Sourced posts are upserted by slug: inserted if missing, otherwise their
 *   title, body, excerpt, author, cover and date are refreshed from blogData.ts.
 *
 * WARNING: if Preview and Production share one database, applying this changes
 * the LIVE blog immediately, whatever branch is deployed.
 */
import { and, eq, inArray, sql } from 'drizzle-orm';

import { countWords } from '../lib/blog/types';
import { BLOG_SEED } from '../lib/blogData';
import { getDb } from '../lib/db/client';
import { blogs } from '../lib/db/schema';

const PLACEHOLDERS: Array<{ id: string; slug: string }> = [
  { id: '00000000-0000-4000-8000-000000000001', slug: 'grand-opening-downtown' },
  { id: '00000000-0000-4000-8000-000000000002', slug: 'perfect-brew-guide' },
  { id: '00000000-0000-4000-8000-000000000003', slug: 'community-first' },
  { id: '00000000-0000-4000-8000-000000000004', slug: 'new-snack-arrivals' },
];

async function main() {
  const apply = process.argv.includes('--apply');
  const db = getDb();

  // Host only, so the log shows which database this is without the password.
  const host = (process.env.DATABASE_URL ?? '').match(/@([^/?]+)/)?.[1] ?? '(unknown host)';
  console.log(`${apply ? 'APPLYING to' : 'DRY RUN against'} ${host}\n`);

  // --- placeholders -------------------------------------------------------
  const found = await db
    .select({ id: blogs.id, slug: blogs.slug, status: blogs.status, title: blogs.title })
    .from(blogs)
    .where(inArray(blogs.id, PLACEHOLDERS.map((p) => p.id)));

  for (const placeholder of PLACEHOLDERS) {
    const row = found.find((r) => r.id === placeholder.id);
    if (!row) {
      console.log(`skip    placeholder ${placeholder.slug}: not in database`);
    } else if (row.slug !== placeholder.slug) {
      console.log(`skip    ${row.slug}: id matches a placeholder but slug changed, leaving it`);
    } else if (row.status === 'trash') {
      console.log(`skip    "${row.title}": already in trash`);
    } else {
      console.log(`trash   "${row.title}" (was ${row.status})`);
      if (apply) {
        await db
          .update(blogs)
          .set({ status: 'trash', updatedAt: new Date() })
          .where(and(eq(blogs.id, placeholder.id), eq(blogs.slug, placeholder.slug)));
      }
    }
  }

  // --- sourced posts ------------------------------------------------------
  const existing = await db
    .select({ slug: blogs.slug })
    .from(blogs)
    .where(inArray(blogs.slug, BLOG_SEED.map((p) => p.slug)));
  const existingSlugs = new Set(existing.map((r) => r.slug));

  for (const post of BLOG_SEED) {
    const action = existingSlugs.has(post.slug) ? 'update' : 'insert';
    console.log(`${action.padEnd(7)} "${post.title}"`);
    if (!apply) continue;

    const values = {
      title: post.title,
      content: post.content,
      excerpt: post.excerpt,
      status: 'published' as const,
      publishedAt: new Date(post.publishedAt),
      author: post.author,
      featuredImage: post.featuredImage,
      wordCount: countWords(post.content),
      updatedAt: new Date(),
    };

    await db
      .insert(blogs)
      .values({ id: post.id, slug: post.slug, ...values })
      .onConflictDoUpdate({ target: blogs.slug, set: values });
  }

  // --- result ---------------------------------------------------------------
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(blogs)
    .where(eq(blogs.status, 'published'));

  console.log(
    apply
      ? `\nDone. ${count} published post(s) now in the database.`
      : `\nDry run only — nothing was written. Re-run with --apply to make these changes.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
