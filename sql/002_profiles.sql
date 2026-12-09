-- Ricostruito dallo schema visto nella dashboard (creato a mano da Table Editor).
-- Il profilo viene creato dal trigger in 003_profiles_trigger.sql.

create table public.profiles (
  id uuid primary key default auth.uid()
    references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  nome text not null
);

alter table public.profiles enable row level security;

create policy "Utente legge il suo profilo"
  on public.profiles for select to authenticated
  using (id = auth.uid());

create policy "Utente modifica il suo profilo"
  on public.profiles for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());
