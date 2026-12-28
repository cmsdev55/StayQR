import { SectionHeading } from "@/components/ui/section-heading";
import { LAUNCH_COMMENTS, LAUNCH_SOURCE } from "@/content/launch-comments";

/**
 * What people said about EndureQR (from our launch; source in content/launch-comments.ts). Name and words only, no
 * stars, no markup, and never labelled as customer reviews: these people commented, they didn't necessarily buy.
 */
export function LaunchComments() {
  return (
    <section aria-labelledby="launch-comments-title" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading id="launch-comments-title" eyebrow="Feedback" title="What people *say.*" intro="What people have said about EndureQR." />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {LAUNCH_COMMENTS.map((c) => (
            <li key={c.name}>
              <figure className="flex h-full flex-col rounded-md border border-line bg-bg-raised p-6">
                <blockquote cite={LAUNCH_SOURCE.url} className="flex-1 text-body-sm text-fg-muted">
                  <p>“{c.quote}”</p>
                </blockquote>
                <figcaption className="mt-5 text-body-sm font-medium text-fg">{c.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
