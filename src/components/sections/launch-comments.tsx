import { SectionHeading } from "@/components/ui/section-heading";
import { LAUNCH_COMMENTS, LAUNCH_SOURCE } from "@/content/launch-comments";

/** What people said on our StartupBase launch: name and words only, linked to the source. No stars, no markup. */
export function LaunchComments() {
  return (
    <section aria-labelledby="launch-comments-title" className="border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading
          id="launch-comments-title"
          eyebrow={`From our ${LAUNCH_SOURCE.name} launch`}
          title="What people *say.*"
          intro={
            <>
              Comments people left when EndureQR launched on {LAUNCH_SOURCE.name}.{" "}
              <a href={LAUNCH_SOURCE.url} target="_blank" rel="noopener" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                Read the full discussion
              </a>
            </>
          }
        />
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
