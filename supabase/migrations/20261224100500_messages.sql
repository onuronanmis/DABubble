create table public.messages (
  id bigint generated always as identity primary key,
  author_id uuid default auth.uid() references public.profiles (id) on delete set null,
  channel_id bigint references public.channels (id) on delete cascade,
  conversation_id bigint references public.conversations (id) on delete cascade,
  parent_id bigint,
  content text not null check (char_length(trim(content)) between 1 and 4000),
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  check (num_nonnulls(channel_id, conversation_id) = 1),
  unique (id, channel_id),
  unique (id, conversation_id),
  foreign key (parent_id, channel_id)
    references public.messages (id, channel_id) on delete cascade,
  foreign key (parent_id, conversation_id)
    references public.messages (id, conversation_id) on delete cascade
);

create index messages_channel_idx on public.messages (channel_id, created_at);
create index messages_conversation_idx on public.messages (conversation_id, created_at);
create index messages_parent_idx on public.messages (parent_id);

alter table public.messages enable row level security;
