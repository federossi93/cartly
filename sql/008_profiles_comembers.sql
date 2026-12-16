-- Permette di leggere il nome dei membri dei propri gruppi.

-- 1. Collegamento household_members -> profiles (serve a Supabase per
--    unire le due tabelle in una sola query: select("profiles(nome)")).
alter table public.household_members
  add constraint household_members_user_id_profiles_fkey
  foreign key (user_id) references public.profiles(id) on delete cascade;

-- 2. true se l'utente loggato condivide almeno un gruppo con uid.
--    security definer + search_path vuoto: come is_household_member,
--    evita la ricorsione delle policy.
create function public.shares_household_with(uid uuid)
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select exists (
    select 1
    from public.household_members mine
    join public.household_members theirs
      on theirs.household_id = mine.household_id
    where mine.user_id = auth.uid()
      and theirs.user_id = uid
  );
$$;

-- 3. Si aggiunge alla policy esistente "Utente legge il suo profilo":
--    le policy di SELECT si sommano (OR).
create policy "Membri leggono i profili dei co-membri"
  on public.profiles for select to authenticated
  using (public.shares_household_with(id));
