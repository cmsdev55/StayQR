import type { Metadata } from "next";
import Link from "@/components/link";
import { deleteReviewAdminAction, setReviewStatusAction } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/admin-ui";
import { PlanBadge, when } from "@/components/admin/format";
import { Badge } from "@/components/ui/badge";
import { adminReviews } from "@/lib/server/reviews";

export const metadata: Metadata = { title: "Reviews" };

const STATUS_BADGE = { pending: "warning", approved: "accent", rejected: "neutral" } as const;

export default async function AdminReviews() {
  const reviews = await adminReviews();
  const pending = reviews.filter((r) => r.status === "pending").length;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight">Reviews</h1>
        <p className="mt-1 max-w-[80ch] text-body-sm text-fg-muted">
          {pending ? `${pending} waiting for a check. ` : ""}Approved reviews appear on the pricing page. Reject only spam, abuse, links or
          personal details. Publish honest low ratings too: hiding negative reviews misleads buyers and is not allowed under consumer law (for example the US FTC rule on reviews).
        </p>
      </div>
      {!reviews.length && <p className="text-fg-muted">No reviews yet. Paying customers get a review request about two weeks after their first payment.</p>}
      <ul className="space-y-4">
        {reviews.map((r) => (
          <li key={r.id} className="rounded-md border border-line bg-bg-raised p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={STATUS_BADGE[r.status]}>{r.status}</Badge>
              {r.plan && <PlanBadge plan={r.plan} />}
              <span className="font-mono text-[13px] text-accent-text" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-fg-subtle">{"★".repeat(5 - r.rating)}</span></span>
              <span className="ml-auto text-body-sm text-fg-subtle">{when(new Date(r.updatedAt))}</span>
            </div>
            <p className="mt-3 font-semibold text-fg">{r.title}</p>
            <p className="mt-1 whitespace-pre-line text-fg-muted">{r.body}</p>
            <p className="mt-3 text-body-sm text-fg-subtle">
              Shown as <span className="text-fg">{r.displayName}</span>{r.role ? `, ${r.role}` : ""} · by <Link href={`/admin/users/${r.userId}`} className="hover:underline">{r.email}</Link>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {r.status !== "approved" && <ActionButton run={setReviewStatusAction.bind(null, r.id, "approved")} label="Approve and publish" variant="primary" />}
              {r.status !== "rejected" && <ActionButton run={setReviewStatusAction.bind(null, r.id, "rejected")} label="Reject" confirm="Reject this review? Only reject spam, abuse, links or personal details, not low ratings." />}
              {r.status !== "pending" && <ActionButton run={setReviewStatusAction.bind(null, r.id, "pending")} label="Back to pending" variant="ghost" />}
              <ActionButton run={deleteReviewAdminAction.bind(null, r.id)} label="Delete" variant="ghost" danger confirm="Delete this review for good?" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
