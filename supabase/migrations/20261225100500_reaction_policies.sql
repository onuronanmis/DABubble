revoke all on public.reactions from anon, authenticated;
grant select, insert (message_id, emoji), delete
on public.reactions to authenticated;

create policy "Message readers can read reactions"
on public.reactions for select to authenticated
using (exists (select 1 from public.messages where id = message_id));

create policy "Message readers can add reactions"
on public.reactions for insert to authenticated
with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.messages where id = message_id)
);

create policy "Users can remove their reactions"
on public.reactions for delete to authenticated
using (user_id = (select auth.uid()));
