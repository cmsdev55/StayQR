"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * EndureQR's own confirm and prompt popups, in place of the browser's window.confirm / window.prompt.
 * Built on the native <dialog> element (showModal), so focus stays inside, Esc cancels and the page behind is inert.
 *
 *   const dialog = useDialog();
 *   if (!(await dialog.confirm({ title: "Delete this code?", body: "…", confirmLabel: "Delete", danger: true }))) return;
 *   const name = await dialog.prompt({ title: "New folder", label: "Folder name" }); // null when cancelled
 */

type Base = { title: string; body?: ReactNode; confirmLabel?: string; cancelLabel?: string; danger?: boolean };
export type ConfirmOptions = Base;
export type PromptOptions = Base & { label: string; defaultValue?: string; placeholder?: string; maxLength?: number };

type Request =
  | ({ kind: "confirm"; resolve: (ok: boolean) => void } & ConfirmOptions)
  | ({ kind: "prompt"; resolve: (value: string | null) => void } & PromptOptions);

type Api = { confirm: (o: ConfirmOptions) => Promise<boolean>; prompt: (o: PromptOptions) => Promise<string | null> };

const Ctx = createContext<Api | null>(null);

export function useDialog(): Api {
  const api = useContext(Ctx);
  if (!api) throw new Error("useDialog needs a <DialogProvider> above it");
  return api;
}

export function DialogProvider({ children }: { children: ReactNode }) {
  const [req, setReq] = useState<Request | null>(null);
  const confirm = useCallback((o: ConfirmOptions) => new Promise<boolean>((resolve) => setReq({ kind: "confirm", resolve, ...o })), []);
  const prompt = useCallback((o: PromptOptions) => new Promise<string | null>((resolve) => setReq({ kind: "prompt", resolve, ...o })), []);
  const [api] = useState<Api>(() => ({ confirm, prompt }));
  // leaving the page with a popup open counts as Cancel
  const open = useRef<Request | null>(null);
  open.current = req;
  useEffect(() => () => {
    const r = open.current;
    if (r?.kind === "confirm") r.resolve(false);
    else r?.resolve(null);
  }, []);
  return (
    <Ctx.Provider value={api}>
      {children}
      {req && <DialogView key={req.title + req.kind} req={req} done={() => setReq(null)} />}
    </Ctx.Provider>
  );
}

function DialogView({ req, done }: { req: Request; done: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const settled = useRef(false);
  const [value, setValue] = useState(req.kind === "prompt" ? req.defaultValue ?? "" : "");
  const titleId = useId();
  const bodyId = useId();

  const finish = useCallback(
    (ok: boolean) => {
      if (settled.current) return;
      settled.current = true;
      if (req.kind === "confirm") req.resolve(ok);
      else req.resolve(ok ? value.trim() || null : null);
      ref.current?.close();
      done();
    },
    [req, value, done],
  );

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const okLabel = req.confirmLabel ?? (req.kind === "prompt" ? "Save" : "OK");
  const canSubmit = req.kind === "confirm" || value.trim().length > 0;

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={req.body ? bodyId : undefined}
      onCancel={(e) => { e.preventDefault(); finish(false); }}
      onClick={(e) => { if (e.target === ref.current) finish(false); }}
      className={cn(
        "m-auto w-[min(440px,calc(100vw-2rem))] rounded-lg border border-line-strong bg-bg-overlay p-0 text-fg shadow-lg",
        "backdrop:bg-black/60 backdrop:backdrop-blur-sm",
        "open:animate-[dialog-in_180ms_cubic-bezier(.2,.8,.2,1)] motion-reduce:open:animate-none",
      )}
    >
      <form
        method="dialog"
        className="p-6"
        onSubmit={(e) => { e.preventDefault(); if (canSubmit) finish(true); }}
      >
        <h2 id={titleId} className="font-display text-h4 font-semibold text-fg">{req.title}</h2>
        {req.body && <div id={bodyId} className="mt-2 text-body-sm text-fg-muted">{req.body}</div>}
        {req.kind === "prompt" && (
          <Input
            label={req.label}
            hideLabel
            size="sm"
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={req.placeholder ?? req.label}
            maxLength={req.maxLength ?? 80}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-4"
          />
        )}
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" size="sm" variant="secondary" onClick={() => finish(false)} autoFocus={req.kind === "confirm"}>
            {req.cancelLabel ?? "Cancel"}
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={!canSubmit}
            className={cn(req.danger && "bg-danger text-white hover:shadow-none focus-visible:shadow-none")}
          >
            {okLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
