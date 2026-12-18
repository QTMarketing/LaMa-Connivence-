import sanitizeHtml from 'sanitize-html';

/**
 * Server-side sanitising for blog post HTML.
 *
 * Replaces isomorphic-dompurify on the server. That package runs DOMPurify on
 * top of jsdom, and every blog post page returned 500 on Vercel (preview and
 * production) while the jsdom-free blog index worked. sanitize-html is pure JS
 * (htmlparser2), so there is no jsdom in the serverless function at all.
 *
 * The allowlist matches what the TipTap editor produces (StarterKit, Link,
 * lib/customImageExtension.ts) plus tables for sourced posts. Scripts, iframes,
 * event handlers, inline styles and javascript: URLs are all dropped.
 */
const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    'p', 'br', 'hr',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'strong', 'b', 'em', 'i', 'u', 's', 'strike', 'code', 'pre', 'blockquote',
    'ul', 'ol', 'li',
    'a', 'img', 'figure', 'figcaption',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption',
    'span', 'div',
  ],
  allowedAttributes: {
    a: ['href', 'title', 'target', 'rel'],
    img: ['src', 'alt', 'title', 'width', 'height', 'data-align'],
    th: ['colspan', 'rowspan', 'scope'],
    td: ['colspan', 'rowspan'],
    ol: ['start'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesByTag: { img: ['http', 'https'] },
  allowProtocolRelative: false,
  transformTags: {
    // A link that opens a new tab must not hand the new page window.opener.
    a: (tagName, attribs) => {
      if (attribs.target === '_blank') {
        const rel = new Set((attribs.rel ?? '').split(/\s+/).filter(Boolean));
        rel.add('noopener');
        rel.add('noreferrer');
        return { tagName, attribs: { ...attribs, rel: [...rel].join(' ') } };
      }
      return { tagName, attribs };
    },
  },
};

export function sanitizePostHtml(html: string): string {
  return sanitizeHtml(html, OPTIONS);
}
