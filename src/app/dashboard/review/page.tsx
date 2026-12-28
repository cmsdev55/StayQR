import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { ReviewForm } from "@/components/dashboard/review-form";
import { requireUser } from "@/lib/server/auth";
import { myReview, reviewerPlan } from "@/lib/server/reviews";

export const metadata: Metadata = { title: "Write a review" };

export default async function ReviewPage() {
  const user = await requireUser("/dashboard/review");
  const [plan, review] = await Promise.all([reviewerPlan(user.id), myReview(user.id)]);
  return (
    <div className="max-w-[720px]">
      <h1 className="font-display text-h4 font-semibold text-fg sm:text-[26px]">{review ? "Your review" : "Write a review"}</h1>
      <p className="mt-1 max-w-[62ch] text-fg-muted">
        Tell other people what EndureQR is like to use. Good or bad, an honest review helps someone decide, and it tells us what to fix.
      </p>
      {plan ? (
        <ReviewForm initial={review} defaultName={user.name?.trim().split(/\s+/)[0] ?? ""} />
      ) : (
        <section className="mt-6 rounded-md border border-line bg-bg-raised p-5 sm:p-6">
          <h2 className="font-semibold text-fg">Reviews are for paying customers</h2>
          <p className="mt-1 text-fg-muted">So that every review on our site comes from someone who uses EndureQR Pro or Lifetime, you can write one once you have a plan.</p>
          <ButtonLink href="/dashboard/billing" size="sm" variant="secondary" className="mt-4">See plans</ButtonLink>
        </section>
      )}
    </div>
  );
}
