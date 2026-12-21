import { BLOG_AUTHOR, BLOG_POSTS } from "@/content/blog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]!);

/** RSS 2.0 feed of the blog, for feed readers and aggregators. */
export function GET() {
  const items = BLOG_POSTS.map(
    (p) => `    <item>
      <title>${esc(p.h1)}</title>
      <link>${SITE_URL}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${p.slug}</guid>
      <pubDate>${new Date(`${p.published}T09:00:00+05:00`).toUTCString()}</pubDate>
      <category>${esc(p.category)}</category>
      <dc:creator>${esc(BLOG_AUTHOR.name)}</dc:creator>
      <description>${esc(p.description)}</description>
    </item>`,
  ).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>EndureQR Blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Practical posts on QR codes: fixes, how-tos and ideas, checked against primary sources.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
