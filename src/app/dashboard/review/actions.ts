"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/server/auth";
import { deleteMyReview, ReviewError, saveReview, type ReviewInput } from "@/lib/server/reviews";

export type ReviewResult = { ok: true } | { ok: false; error: string };

export async function saveReviewAction(input: ReviewInput): Promise<ReviewResult> {
  const user = await requireUser("/dashboard/review");
  try {
    await saveReview(user.id, input);
  } catch (e) {
    if (e instanceof ReviewError) return { ok: false, error: e.message };
    console.error("save review failed", e);
    return { ok: false, error: "Something went wrong saving your review. Please try again." };
  }
  revalidatePath("/dashboard/review");
  return { ok: true };
}

export async function deleteReviewAction(): Promise<ReviewResult> {
  const user = await requireUser("/dashboard/review");
  await deleteMyReview(user.id);
  // a published review disappears from the public pages straight away
  revalidatePath("/pricing");
  revalidatePath("/dashboard/review");
  return { ok: true };
}
