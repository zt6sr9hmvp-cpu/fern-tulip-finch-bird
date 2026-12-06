-- Matters, payments and Stripe bookkeeping. user_id is the verified Better Auth
-- user id (TEXT); every read and write is scoped to it in the server functions.

create table if not exists matters (
  id text primary key,
  user_id text not null,
  business_name text not null,
  size text not null check (size in ('sole', 'small', 'mid', 'large')),
  direction text not null check (direction in ('we-approach', 'they-approach')),
  issue text not null,
  country text not null default 'GB' check (country in ('GB', 'US')),
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'active', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists matters_user_idx on matters (user_id, created_at desc);

create table if not exists payments (
  id text primary key,
  user_id text not null,
  matter_id text references matters (id),
  stripe_session_id text unique,
  stripe_payment_intent_id text,
  stripe_invoice_id text unique,
  amount integer not null,
  currency text not null,
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'expired', 'failed', 'refunded')),
  product_slug text not null,
  created_at timestamptz not null default now()
);

create index if not exists payments_user_idx on payments (user_id, created_at desc);
create index if not exists payments_matter_idx on payments (matter_id);

-- Idempotency: one row per Stripe event id that has been handled.
create table if not exists stripe_events (
  event_id text primary key,
  type text not null,
  processed_at timestamptz not null default now()
);

create table if not exists subscriptions (
  stripe_subscription_id text primary key,
  stripe_customer_id text,
  user_id text,
  matter_id text references matters (id),
  status text not null,
  product_slug text,
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists subscriptions_user_idx on subscriptions (user_id);

-- Newsfeed foundation. Rows are public-safe summaries (no client names or
-- matter text). Aggregators for top-100 solicitors, precedents and team
-- repositories will insert here later; until then the app shows placeholders.
create table if not exists newsfeed_items (
  id bigserial primary key,
  feed text not null
    check (feed in ('uk_solicitors', 'us_solicitors', 'precedents', 'repositories', 'network')),
  kind text not null
    check (kind in (
      'matter_created', 'matter_closed', 'solicitor_joined', 'service_integrated',
      'precedent', 'legal_update', 'repository_update'
    )),
  country text check (country in ('GB', 'US')),
  title text not null,
  body text,
  url text,
  source text,
  external_id text,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (source, external_id)
);

create index if not exists newsfeed_items_feed_idx on newsfeed_items (feed, published_at desc);
