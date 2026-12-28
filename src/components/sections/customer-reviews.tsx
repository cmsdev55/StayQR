import { SectionHeading } from "@/components/ui/section-heading";
import { publicReviews } from "@/lib/server/reviews";

const PLAN = { "pro-monthly": "Pro customer", "pro-yearly": "Pro customer", lifetime: "Lifetime customer" } as Record<string, string>;

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5 text-accent-text" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden className={i <= n ? "" : "text-fg-subtle"}>
          <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Approved reviews from paying customers. Renders nothing until there is at least one. Deliberately no Review or
 * AggregateRating structured data: Google doesn't show stars for reviews a business collects about itself, and
 * marking them up anyway counts as self-serving review markup.
 */
export async function CustomerReviews() {
  const { reviews, count, average } = await publicReviews(6);
  if (!reviews.length) return null;
  return (
    <section aria-labelledby="reviews-title" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="reviews-title"
          eyebrow="Customer reviews"
          title="What customers *say.*"
          intro={`${count} review${count === 1 ? "" : "s"} from EndureQR Pro and Lifetime customers${average ? `, average ${average.toFixed(1)} out of 5` : ""}. We publish every genuine review, including low ratings.`}
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.id} className="flex flex-col rounded-md border border-line bg-bg-raised p-6">
              <Stars n={r.rating} />
              <p className="mt-4 font-semibold text-fg">{r.title}</p>
              <p className="mt-2 flex-1 whitespace-pre-line text-body-sm text-fg-muted">{r.body}</p>
              <p className="mt-5 text-body-sm text-fg">
                {r.displayName}
                <span className="block text-fg-subtle">{[r.role, r.plan ? PLAN[r.plan] : null].filter(Boolean).join(" · ")}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
