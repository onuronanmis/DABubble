revoke all on public.profiles from anon, authenticated;
grant select, update (name, avatar) on public.profiles to authenticated;

create policy "Signed in users can read profiles"
on public.profiles for select to authenticated
using (true);

create policy "Users can update their own profile"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));
