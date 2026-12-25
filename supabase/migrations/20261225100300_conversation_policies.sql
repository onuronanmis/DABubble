revoke all on public.conversations from anon, authenticated;
grant select, insert (user_one_id, user_two_id)
on public.conversations to authenticated;

create policy "Participants can read conversations"
on public.conversations for select to authenticated
using ((select auth.uid()) in (user_one_id, user_two_id));

create policy "Participants can start conversations"
on public.conversations for insert to authenticated
with check ((select auth.uid()) in (user_one_id, user_two_id));
