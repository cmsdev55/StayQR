"use client";

import { useActionState } from "react";
import { earlyAccessAction, type EarlyAccessState } from "@/app/(marketing)/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** The /app page's early-access form: one email field, then a thank-you in place of the form. */
export function EarlyAccessForm() {
  const [state, send, busy] = useActionState<EarlyAccessState, FormData>(earlyAccessAction, undefined);
  if (state?.ok) {
    return (
      <div role="status" className="glass max-w-[52ch] rounded-lg p-5 text-body-sm text-fg-muted">
        <p className="font-medium text-fg">Thanks, you&apos;re on the list.</p>
        <p className="mt-1">We&apos;ll add you as a tester and email you the Google Play install link, usually within one business day.</p>
      </div>
    );
  }
  return (
    <form action={send} className="flex max-w-[560px] flex-col gap-3 sm:flex-row sm:items-start">
      <Input
        label="Your Google account email"
        hideLabel
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="you@gmail.com"
        hint="The Google account on your Android phone."
        error={state?.error}
        className="flex-1"
      />
      {/* honeypot, hidden from people */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Button type="submit" size="md" disabled={busy} className="shrink-0">
        {busy ? "Sending…" : "Get early access"}
      </Button>
    </form>
  );
}
