revoke all on public.messages from anon, authenticated;
grant select, insert (channel_id, conversation_id, parent_id, content), update (content)
on public.messages to authenticated;

create function private.set_edited_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.edited_at = now();
  return new;
end;
$$;

create trigger on_message_edited
before update of content on public.messages
for each row when (old.content is distinct from new.content)
execute function private.set_edited_at();

create policy "Members can read messages"
on public.messages for select to authenticated
using (
  private.is_channel_member(channel_id)
  or private.is_conversation_member(conversation_id)
);

create policy "Members can send messages"
on public.messages for insert to authenticated
with check (
  author_id = (select auth.uid())
  and (
    private.is_channel_member(channel_id)
    or private.is_conversation_member(conversation_id)
  )
);

create policy "Authors can edit their messages"
on public.messages for update to authenticated
using (author_id = (select auth.uid()))
with check (author_id = (select auth.uid()));
