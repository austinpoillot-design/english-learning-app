-- ============================================================
-- Learn English · Accès admin aux comptes (table progress)
-- À exécuter UNE fois : Supabase → SQL Editor → New query → coller → Run
-- Autorise le compte admin à voir et réinitialiser les comptes.
-- ============================================================

drop policy if exists "admin_read_progress" on public.progress;
create policy "admin_read_progress" on public.progress
  for select
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');

drop policy if exists "admin_write_progress" on public.progress;
create policy "admin_write_progress" on public.progress
  for update
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com')
  with check (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');

-- Nécessaire pour le bouton ♻️ Réinitialiser (l'upsert passe par une insertion)
drop policy if exists "admin_insert_progress" on public.progress;
create policy "admin_insert_progress" on public.progress
  for insert
  with check (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');

-- Nécessaire pour le bouton 🗑️ Supprimer le compte
drop policy if exists "admin_delete_progress" on public.progress;
create policy "admin_delete_progress" on public.progress
  for delete
  using (auth.jwt() ->> 'email' = 'austin.poillot@icloud.com');
