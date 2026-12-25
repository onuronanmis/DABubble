create table public.conversations (
  id bigint generated always as identity primary key,
  user_one_id uuid not null references public.profiles (id) on delete cascade,
  user_two_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  check (user_one_id <= user_two_id),
  unique (user_one_id, user_two_id)
);

create index conversations_user_two_id_idx on public.conversations (user_two_id);

alter table public.conversations enable row level security;
