-- Ricostruito dallo schema visto nella dashboard (creato a mano da Table Editor).
-- Verifica con Schema Visualizer -> "Copy as SQL" se vuoi la versione esatta.

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  done boolean not null default false,
  created_at timestamptz default now(),
  user_id uuid default auth.uid() references auth.users(id)
);

alter table public.products enable row level security;

-- Policy iniziale: ognuno gestisce solo i suoi prodotti.
-- Verra' sostituita da 007_products_policy.sql.
create policy "Utente gestisce i suoi prodotti"
  on public.products for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
