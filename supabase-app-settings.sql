-- ============================================================
-- Learn English · Table de réglages (dashboard admin)
-- À exécuter UNE fois : Supabase → SQL Editor → New query → coller → Run
-- ============================================================

create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_settings enable row level security;

-- Tout le monde peut lire les réglages (l'app en a besoin)
drop policy if exists "app_settings_read" on public.app_settings;
create policy "app_settings_read" on public.app_settings
  for select using (true);

-- Seul le compte admin peut modifier
drop policy if exists "app_settings_update" on public.app_settings;
create policy "app_settings_update" on public.app_settings
  for update
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com')
  with check (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');

drop policy if exists "app_settings_insert" on public.app_settings;
create policy "app_settings_insert" on public.app_settings
  for insert
  with check (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');

-- État initial : maintenance désactivée
insert into public.app_settings (key, value)
values ('maintenance', 'false'::jsonb)
on conflict (key) do nothing;
