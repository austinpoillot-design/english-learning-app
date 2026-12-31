-- ============================================================
-- Learn English · Notifications régulières (quotidiennes)
-- À exécuter UNE fois : Supabase → SQL Editor → New query → coller → Run
-- ============================================================

create table if not exists public.notification_rules (
  id uuid primary key default gen_random_uuid(),
  enabled boolean not null default true,
  name text not null default 'Notification',
  send_time text not null default '08:30',
  target text not null default 'all',
  min_days int,
  min_streak int,
  level text,
  title text not null default 'Learn English 🇬🇧',
  body text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.notification_log (
  id uuid primary key default gen_random_uuid(),
  rule_id uuid references public.notification_rules(id) on delete cascade,
  sent_on date not null,
  sent_count int not null default 0,
  unique (rule_id, sent_on)
);

alter table public.notification_rules enable row level security;
alter table public.notification_log enable row level security;

-- Seul le compte admin gère les règles (depuis le dashboard)
drop policy if exists "nr_admin_all" on public.notification_rules;
create policy "nr_admin_all" on public.notification_rules
  for all
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com')
  with check (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');

drop policy if exists "nl_admin_all" on public.notification_log;
create policy "nl_admin_all" on public.notification_log
  for all
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com')
  with check (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');
