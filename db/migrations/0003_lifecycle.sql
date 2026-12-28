-- Customer emails (thank-you, review request, renewal reminder) and on-site customer reviews. Additive only.

-- One row per email of a kind we send automatically. The unique key makes every send idempotent: a webhook replay or
-- a second cron run can't send the same email twice. ref is what the email is about (a subscription or order id, a
-- renewal date), so each renewal gets its own reminder.
create table if not exists public.email_log (
  id       bigserial primary key,
  user_id  uuid not null references public.profiles (id) on delete cascade,
  kind     text not null check (kind in ('thanks', 'review_request', 'renewal_reminder')),
  ref      text not null default '',
  sent_at  timestamptz not null default now(),
  unique (user_id, kind, ref)
);

-- "Don't email me about reviews" (the unsubscribe link in review requests). Receipts and renewal reminders still go:
-- they are about the account, not marketing.
alter table public.profiles add column if not exists marketing_opt_out_at timestamptz;

-- One review per account; editing it sends it back for approval. Approval is only for spam, abuse and personal data:
-- honest low ratings are published too (hiding them would mislead people reading the reviews).
create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null unique references public.profiles (id) on delete cascade,
  rating        smallint not null check (rating between 1 and 5),
  title         text not null check (length(title) between 3 and 80),
  body          text not null check (length(body) between 20 and 1000),
  display_name  text not null check (length(display_name) between 2 and 40),
  role          text check (length(role) <= 60),
  plan          text,                                          -- what they had when they wrote it: pro-monthly | pro-yearly | lifetime
  status        text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  approved_at   timestamptz
);
create index if not exists reviews_public_idx on public.reviews (status, approved_at desc);
