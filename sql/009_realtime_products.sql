-- Abilita Supabase Realtime sulla tabella products:
-- l'app riceve gli eventi di insert/update/delete dei prodotti di gruppo.
-- Le policy RLS valgono anche per gli eventi (per insert e update).
alter publication supabase_realtime add table public.products;
