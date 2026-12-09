drop policy "Utente gestisce i suoi prodotti" on public.products;

create policy "Prodotti personali e del gruppo"
  on public.products for all to authenticated
  using (
    (household_id is null and user_id = auth.uid())
    or (household_id is not null and public.is_household_member(household_id))
  )
  with check (
    (household_id is null and user_id = auth.uid())
    or (household_id is not null and public.is_household_member(household_id))
  );
