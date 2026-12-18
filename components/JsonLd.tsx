/**
 * Renders schema.org structured data as the Next.js JSON-LD guide recommends
 * (node_modules/next/dist/docs/01-app/02-guides/json-ld.md).
 *
 * JSON.stringify does not escape HTML, and post titles and excerpts are
 * admin-entered, so "<" is replaced to stop a "</script>" in content from
 * closing the tag early.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
