-- ============================================================
-- Learn English · Notifications push (web push / VAPID)
-- À exécuter UNE fois : Supabase → SQL Editor → New query → coller → Run
-- Mémorise quels téléphones ont accepté les notifications.
-- ============================================================

create table if not exists public.push_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  endpoint text not null default '',
  p256dh text not null default '',
  auth text not null default '',
  pseudo text,
  updated_at timestamptz not null default now()
);

alter table public.push_subscriptions enable row level security;

drop policy if exists "ps_select_own" on public.push_subscriptions;
create policy "ps_select_own" on public.push_subscriptions
  for select
  using (auth.uid() = user_id);

drop policy if exists "ps_insert_own" on public.push_subscriptions;
create policy "ps_insert_own" on public.push_subscriptions
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "ps_update_own" on public.push_subscriptions;
create policy "ps_update_own" on public.push_subscriptions
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- L'admin voit qui est abonné (dashboard, onglet 🔔 Annonces)
drop policy if exists "ps_admin_select" on public.push_subscriptions;
create policy "ps_admin_select" on public.push_subscriptions
  for select
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');
