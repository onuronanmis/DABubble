create table public.channel_members (
  channel_id bigint not null references public.channels (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (channel_id, user_id)
);

create index channel_members_user_id_idx on public.channel_members (user_id);

alter table public.channel_members enable row level security;
