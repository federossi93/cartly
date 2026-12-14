-- Collegamento products -> profiles, per mostrare chi ha aggiunto un prodotto
-- con una sola query: select("*, profiles(nome)").
-- Fallisce se esiste un prodotto con user_id senza riga in profiles:
-- in quel caso cancella o correggi quella riga e riesegui.
alter table public.products
  add constraint products_user_id_profiles_fkey
  foreign key (user_id) references public.profiles(id) on delete cascade;
