create schema if not exists private;

grant usage on schema private to authenticated;

create function private.is_channel_member(target_channel_id bigint)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.channel_members
    where channel_id = target_channel_id and user_id = (select auth.uid())
  );
$$;

create function private.is_conversation_member(target_conversation_id bigint)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.conversations
    where id = target_conversation_id
      and (select auth.uid()) in (user_one_id, user_two_id)
  );
$$;

revoke execute on all functions in schema private from public;
grant execute on all functions in schema private to authenticated;
