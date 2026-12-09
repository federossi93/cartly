create function public.is_household_member(hid uuid)
returns boolean
language sql
security definer
set search_path = ''
stable
as $$
  select exists (
    select 1 from public.household_members
    where household_id = hid and user_id = auth.uid()
  );
$$;

create policy "Membri leggono il gruppo"
  on public.households for select to authenticated
  using (public.is_household_member(id));

create policy "Creatore modifica il gruppo"
  on public.households for update to authenticated
  using (created_by = auth.uid())
  with check (created_by = auth.uid());

create policy "Creatore elimina il gruppo"
  on public.households for delete to authenticated
  using (created_by = auth.uid());

create policy "Membri leggono i membri del gruppo"
  on public.household_members for select to authenticated
  using (public.is_household_member(household_id));

create policy "Utente esce dal gruppo"
  on public.household_members for delete to authenticated
  using (user_id = auth.uid());
