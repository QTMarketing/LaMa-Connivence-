import type { BlogView } from '@/lib/blog/types';

/**
 * Blog posts that ship with the code. Public pages ALWAYS show these, merged
 * with whatever published posts the database holds (lib/blog/queries.ts), so
 * they appear even when nobody can access the database to add them. If a
 * database post has the same slug, the database version wins, so an editor's
 * changes in Admin → Blog take over. The seeder and `npm run db:sync-blog` also
 * copy them into Postgres.
 *
 * Real content only — no placeholder posts. Every fact comes from the press
 * sources linked at the end of each post. Add new posts through the admin editor.
 *
 * REVIEW BEFORE DEPLOY: the last three posts are drafts added for local review
 * (see blog-drafts/). The CSNews post conflicts with the CSP store count
 * (71 vs 136); resolve that before anything here is seeded or deployed.
 *
 * Kept newest first: the fallback path serves this array in order, while the
 * database sorts by publishedAt, so the timestamps are staggered to match.
 *
 * Ids are the deterministic uuids the seeder uses, so a fallback render and a
 * live render produce the same React keys.
 */
/**
 * Slugs of the old placeholder posts ("Grand Opening in Downtown", ...). An
 * earlier seed put them in the database; public pages hide them and their URLs
 * 404 even while the rows still exist. They stay visible in Admin → Blog.
 */
export const RETIRED_PLACEHOLDER_SLUGS = [
  'grand-opening-downtown',
  'perfect-brew-guide',
  'community-first',
  'new-snack-arrivals',
];

export const BLOG_SEED: BlogView[] = [
  {
    id: '00000000-0000-4000-8000-000000000101',
    slug: 'quick-track-csp-top-202-2026',
    title: 'As of 2026, Quick Track Ranks No. 53 on CSP’s Top 202 Convenience Stores List',
    excerpt:
      'Quick Track climbed from No. 75 to No. 53 on CSP’s 2026 Top 202, the industry ranking of the largest U.S. convenience-store chains by store count.',
    content: `
      <p>Quick Track Inc. has been ranked <strong>No. 53</strong> on CSP’s <em>Top 202 Convenience Stores 2026</em>, up from <strong>No. 75</strong> on last year’s list.</p>
      <p>CSP’s Top 202 is a list of the largest convenience-store chains ranked by U.S. store count owned and operated or franchised as of Jan. 1, 2026. Quick Track is listed with <strong>136 stores</strong>.</p>
      <h2>About Quick Track</h2>
      <p>As CSP’s 2026 profile notes, Quick Track was established in 2004. It is family-owned, headquartered in Bedford, Texas, and, as of Jan. 1, 2026, operates a growing network of convenience stores across Texas, Arkansas and New Mexico.</p>
      <p>The 2026 profile highlights the company’s focus on customer service, operational excellence and community engagement. It also cites a foodservice program of freshly prepared meal options, complemented by home delivery.</p>
      <h2>The move to LaMa</h2>
      <p>As of the 2026 profile, CSP also notes that Quick Track has been transitioning select locations to the LaMa c-store brand, as the company continues to invest in innovation and store enhancements.</p>
      <h2>Sources</h2>
      <ul>
        <li><a href="https://www.cspdailynews.com/top-202-convenience-stores-2026/quick-track" rel="noopener noreferrer">Quick Track profile — CSP Top 202 Convenience Stores 2026</a></li>
        <li><a href="https://www.cspdailynews.com/top-202-convenience-stores-2026" rel="noopener noreferrer">Full list — CSP Top 202 Convenience Stores 2026</a></li>
      </ul>
    `,
    featuredImage: '/blog/csp-top-202-2026.webp',
    featuredImageAlt:
      'LaMa convenience store exterior in daylight, with orange starburst rays in the sky',
    author: 'Quick Track',
    publishedAt: '2026-12-18T12:00:00.000Z',
    category: null,
    tags: [],
  },
  {
    id: '00000000-0000-4000-8000-000000000102',
    slug: 'quick-track-csnews-top-100-2026',
    title: 'Quick Track Named to Convenience Store News’ 2026 Top 100',
    excerpt:
      'Quick Track Inc. is ranked No. 96 on Convenience Store News’ 2026 Top 100, the annual ranking of U.S. convenience store chains compiled with Nielsen TDLinx.',
    content: `
      <p>Quick Track Inc. of Bedford, Texas, is ranked <strong>No. 96</strong> on the <em>2026 Convenience Store News Top 100</em>, the trade publication’s annual ranking of the largest convenience store chains in the United States.</p>
      <h2>About the ranking</h2>
      <p>The Top 100 was compiled by Convenience Store News in partnership with Nielsen TDLinx, using February 2026 data. Chains are ranked by total U.S. store count. As of February 2026, the Top 100 chains together operated 45,405 of the industry’s 151,808 stores, or 29.9%.</p>
      <h2>Quick Track’s listing</h2>
      <p>Store counts as of February 2026 (Nielsen TDLinx):</p>
      <ul>
        <li>2026 rank: No. 96 (No. 90 in 2025)</li>
        <li>Total U.S. store count: 71</li>
        <li>Company-operated stores: 71</li>
        <li>Franchise/licensee stores: 0</li>
        <li>Primary store name: Quick Track</li>
      </ul>
      <h2>Source</h2>
      <p>“The Great Pivot,” by Melissa Kress and Danielle Romano, <em>Convenience Store News</em>, May 2026. Store counts: Nielsen TDLinx, February 2026.</p>
      <ul>
        <li><a href="https://csnews.com/system/files/downloads/2026-05/CSN_Top100_0526.pdf" rel="noopener noreferrer">2026 Convenience Store News Top 100 (PDF)</a></li>
      </ul>
    `,
    featuredImage: '/blog/csnews-top-100-2026.webp',
    featuredImageAlt:
      'Illustrated map of the six states with LaMa stores, a llama pin in each, on orange',
    author: 'Quick Track',
    publishedAt: '2026-12-18T11:00:00.000Z',
    category: null,
    tags: [],
  },
  {
    id: '00000000-0000-4000-8000-000000000103',
    slug: 'quick-track-csp-top-202-history',
    title: 'Quick Track on CSP’s Top 202: The Rankings, 2022–2026',
    excerpt:
      'CSP’s annual Top 202 ranking of U.S. convenience-store chains listed Quick Track in 2022, 2023, 2025 and 2026. Here is how the rankings have tracked the company, year by year.',
    content: `
      <p>Each year, CSP ranks the largest U.S. convenience-store chains by store count in its Top 202 list. Quick Track Inc., the family-owned chain established in 2004 and based in Bedford, Texas, appeared on the 2022, 2023, 2025 and 2026 lists. Each figure below is as of Jan. 1 of that list’s year.</p>
      <h2>The numbers</h2>
      <table>
        <thead>
          <tr><th>List</th><th>Stores (as of Jan. 1)</th><th>Rank</th><th>Rank the year before</th></tr>
        </thead>
        <tbody>
          <tr><td>2022</td><td>106</td><td>70</td><td>73</td></tr>
          <tr><td>2023</td><td>111</td><td>66</td><td>70</td></tr>
          <tr><td>2025</td><td>94</td><td>75</td><td>73</td></tr>
          <tr><td>2026</td><td>136</td><td>53</td><td>75</td></tr>
        </tbody>
      </table>
      <h2>What CSP has highlighted</h2>
      <ul>
        <li><strong>Store No. 100</strong> opened in 2019, as reported in the 2022 and 2023 profiles.</li>
        <li>In <strong>November 2019</strong>, the chain acquired seven stores from East Texas Fuels Inc. of Marshall, Texas, as reported in the 2022 and 2023 profiles.</li>
        <li><strong>Foodservice:</strong> as of the 2023 and 2025 profiles, the LaMa Cafe and Quik Boba drinks, with fried chicken, breakfast sandwiches, pizza, hot wings and cold turkey sandwiches, plus home delivery.</li>
        <li><strong>The LaMa brand:</strong> as of the 2022 profile, CSP noted the chain was transitioning a few stores to the LaMa c-store name. As of the 2026 profile, it described Quick Track as transitioning select locations to the LaMa brand.</li>
        <li><strong>Where:</strong> Texas, Arkansas and New Mexico, in each of the 2022, 2023, 2025 and 2026 profiles.</li>
      </ul>
      <h2>Sources</h2>
      <ul>
        <li><a href="https://www.cspdailynews.com/top-202-convenience-stores-2022/quick-track" rel="noopener noreferrer">CSP Top 202 Convenience Stores 2022 — Quick Track</a></li>
        <li><a href="https://www.cspdailynews.com/top-202-convenience-stores-2023/quick-track" rel="noopener noreferrer">CSP Top 202 Convenience Stores 2023 — Quick Track</a></li>
        <li><a href="https://www.cspdailynews.com/top-202-convenience-stores-2025/quick-track" rel="noopener noreferrer">CSP Top 202 Convenience Stores 2025 — Quick Track</a></li>
        <li><a href="https://www.cspdailynews.com/top-202-convenience-stores-2026/quick-track" rel="noopener noreferrer">CSP Top 202 Convenience Stores 2026 — Quick Track</a></li>
      </ul>
    `,
    featuredImage: '/blog/csp-top-202-history.webp',
    featuredImageAlt:
      'Four rising orange columns with a starburst and confetti, illustrating growth over the years',
    author: 'Quick Track',
    publishedAt: '2026-12-18T10:00:00.000Z',
    category: null,
    tags: [],
  },
  {
    id: '00000000-0000-4000-8000-000000000104',
    slug: 'quick-track-east-texas-fuels-acquisition-2019',
    title: 'Looking Back: Quick Track Acquires East Texas Fuels’ Marshall Stores (2019)',
    excerpt:
      'In November 2019, Quick Track acquired East Texas Fuels’ seven convenience stores and two development properties in the Marshall, Texas area. At the time, it said it would keep the store employees and the Chevron and ExxonMobil fuel brands.',
    content: `
      <p>In November 2019, Quick Track Inc. acquired the convenience-store business of East Texas Fuels Inc., based in Marshall, Texas. As CSP Daily News reported, Quick Track acquired the convenience-retail assets on Nov. 18, 2019.</p>
      <h2>What the deal included</h2>
      <ul>
        <li>Seven convenience stores</li>
        <li>Two development properties</li>
        <li>All of the real estate interests in East Texas Fuels’ convenience-store chain</li>
      </ul>
      <p>At the time of the deal in 2019, Quick Track said it intended to retain the stores’ employees and to continue carrying the Chevron and ExxonMobil fuel brands across the portfolio.</p>
      <h2>About East Texas Fuels</h2>
      <p>East Texas Fuels was founded in 1992 by T.D. “Rusty” Howell, his son Steve Howell and daughter Leslie Howell Chambers. Steve Howell became sole owner in 2016. With the 2019 sale, the company exited the convenience-store industry. As reported then, it kept its upstream investments in oil fields and production.</p>
      <p>“Corner Capital led a structured process that allowed us to find the most qualified and capable buyer in Quick Track,” Steve Howell said in November 2019. Corner Capital Advisors served as East Texas Fuels’ exclusive financial adviser.</p>
      <p>Carl Ray Polk Jr. of Corner Capital Advisors said at the time that it “will be great to watch Mr. Lama carry on the legacy of customer service that the Howell family built in Marshall.”</p>
      <h2>Quick Track as of 2019</h2>
      <p>As of November 2019, CSP reported that Quick Track operated about 80 convenience stores in Texas and Arkansas. That was its size then, not today.</p>
      <h2>Sources</h2>
      <ul>
        <li><a href="https://www.cspdailynews.com/mergers-acquisitions/quick-track-acquires-7-store-chain" rel="noopener noreferrer">“Quick Track Acquires 7-Store Chain,” Steve Holtz, CSP Daily News, Nov. 26, 2019</a></li>
        <li><a href="https://fuelsmarketnews.com/east-texas-fuels-c-store-and-fuel-distribution-assets-sold-to-quick-track-pasang-lama/" rel="noopener noreferrer">“East Texas Fuels C-Store and Fuel Distribution Assets Sold to Quick Track,” Fuels Market News, Nov. 20, 2019</a></li>
      </ul>
    `,
    featuredImage: '/blog/marshall-acquisition.webp',
    featuredImageAlt:
      'Orange and ink illustration of a fuel station canopy and convenience store',
    author: 'Quick Track',
    publishedAt: '2026-12-18T09:00:00.000Z',
    category: null,
    tags: [],
  },
];
