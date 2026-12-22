import Link from "@/components/link";
import type { BlogPost } from "@/content/blog";

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Blog teasers: category, date, title, standfirst. */
export function BlogCards({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {posts.map((p, i) => (
        <li key={p.slug} data-reveal="" style={{ ["--stagger" as string]: i % 3 }}>
          <Link
            href={`/blog/${p.slug}`}
            className="glass flex h-full flex-col rounded-lg p-6 transition-colors duration-fast ease-stay hover:border-line-strong sm:p-7"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">
              {p.category} · <time dateTime={p.published}>{fmt(p.published)}</time> · {p.readMinutes} min read
            </span>
            <span className="mt-4 font-display text-h3 font-semibold text-fg [text-wrap:balance]">{p.h1}</span>
            <span className="mt-3 text-body-sm text-fg-muted">{p.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
