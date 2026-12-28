import { SectionHeading } from "@/components/ui/section-heading";
import { LaunchCommentsCarousel } from "@/components/sections/launch-comments-carousel";
import { LAUNCH_COMMENTS } from "@/content/launch-comments";

/**
 * What people said about EndureQR (from our launches; sources in content/launch-comments.ts), on the home and pricing
 * pages. Name and words only, no stars, no markup, and never labelled as customer reviews: these people commented,
 * they didn't necessarily buy.
 */
export function LaunchComments() {
  return (
    <section aria-labelledby="launch-comments-title" className="relative overflow-hidden border-t border-line py-24 lg:py-32">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <SectionHeading id="launch-comments-title" eyebrow="Feedback" title="What people *say.*" intro="What people have said about EndureQR." />
      </div>
      <div className="mt-12 lg:mt-16">
        <LaunchCommentsCarousel items={LAUNCH_COMMENTS} />
      </div>
    </section>
  );
}
