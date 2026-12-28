-- EndureQR mobile app (iOS + Android). Additive only: the website keeps working unchanged.
-- Applied by scripts/db-migrate.mjs like 0001–0003. Used by the mobile API in api/.

-- Sign in with Apple (required by App Store rule 4.8 when Google sign-in is offered)
alter table public.profiles add column if not exists apple_sub text unique;

-- Which client a session belongs to: the web cookie or an app's Bearer token
alter table public.sessions add column if not exists client text not null default 'web';
do $$ begin
  alter table public.sessions add constraint sessions_client_check check (client in ('web', 'ios', 'android'));
exception when duplicate_object then null; end $$;

-- Expo push tokens, one row per installed app
create table if not exists public.push_tokens (
  token         text primary key,
  user_id       uuid not null references public.profiles (id) on delete cascade,
  platform      text not null check (platform in ('ios', 'android')),
  created_at    timestamptz not null default now(),
  last_seen_at  timestamptz not null default now()
);
create index if not exists push_tokens_user_idx on public.push_tokens (user_id);

-- In-app purchases (App Store, Google Play), written only by the RevenueCat webhook. Kept apart from
-- public.subscriptions because every row there is a Polar subscription the website can cancel or switch.
create table if not exists public.store_subscriptions (
  id            text primary key,                              -- "<store>:<original transaction id>"
  user_id       uuid not null references public.profiles (id) on delete cascade,
  store         text not null check (store in ('app_store', 'play_store')),
  product_id    text not null,
  plan          text not null check (plan in ('pro-monthly', 'pro-yearly', 'lifetime')),
  status        text not null check (status in ('active', 'past_due', 'cancelled', 'expired')),
  renews_at     timestamptz,
  ends_at       timestamptz,
  sandbox       boolean not null default false,            -- TestFlight / Play test purchases (App Review buys these)
  event_at      timestamptz not null default now(),       -- newest RevenueCat event applied; older ones are ignored
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists store_subscriptions_user_idx on public.store_subscriptions (user_id);

-- Entitlement now reads three sources. Same columns and order as before; with no store rows the answer is identical.
create or replace function public.plan_of(uid uuid)
returns table (tier text, plan text, status text, renews_at timestamptz, ends_at timestamptz, subscription_id text)
language sql stable as $$
  select * from (
    select 'lifetime'::text as tier, 'lifetime'::text as plan, 'active'::text as status,
           null::timestamptz as renews_at, null::timestamptz as ends_at, null::text as subscription_id
      from public.orders o where o.user_id = uid and o.plan = 'lifetime' and o.status = 'paid'
    union all
    select 'lifetime', 'lifetime', 'active', null, null, ss.id
      from public.store_subscriptions ss where ss.user_id = uid and ss.plan = 'lifetime' and ss.status = 'active'
    union all
    select 'pro', s.plan, s.status, s.renews_at, s.ends_at, s.id
      from public.subscriptions s
     where s.user_id = uid
       and (s.status in ('on_trial', 'active', 'past_due')
            or (s.status = 'cancelled' and s.ends_at > now()))
    union all
    select 'pro', ss.plan, ss.status, ss.renews_at, ss.ends_at, ss.id
      from public.store_subscriptions ss
     where ss.user_id = uid and ss.plan <> 'lifetime'
       and (ss.status in ('active', 'past_due') or (ss.status = 'cancelled' and ss.ends_at > now()))
  ) p
  order by case when p.tier = 'lifetime' then 0 else 1 end
  limit 1
$$;
