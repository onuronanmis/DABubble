revoke all on public.channels, public.channel_members from anon, authenticated;
grant select, insert (name, description), update (name, description)
on public.channels to authenticated;
grant select, insert (channel_id, user_id), delete
on public.channel_members to authenticated;

create function private.add_channel_creator()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.channel_members (channel_id, user_id)
  values (new.id, new.created_by);
  return new;
end;
$$;

create trigger on_channel_created
after insert on public.channels
for each row when (new.created_by is not null)
execute function private.add_channel_creator();

create policy "Signed in users can read channels"
on public.channels for select to authenticated
using (true);

create policy "Signed in users can create channels"
on public.channels for insert to authenticated
with check (created_by = (select auth.uid()));

create policy "Members can update channels"
on public.channels for update to authenticated
using (private.is_channel_member(id))
with check (private.is_channel_member(id));

create policy "Members can read channel members"
on public.channel_members for select to authenticated
using (private.is_channel_member(channel_id));

create policy "Members can add channel members"
on public.channel_members for insert to authenticated
with check (private.is_channel_member(channel_id));

create policy "Members can leave channels"
on public.channel_members for delete to authenticated
using (user_id = (select auth.uid()));
