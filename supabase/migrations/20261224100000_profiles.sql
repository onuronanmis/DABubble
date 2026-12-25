create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 60),
  email text,
  avatar text not null default 'elias-neumann' check (
    avatar in (
      'elias-neumann', 'elise-roth', 'frederik-beck',
      'noah-braun', 'sofia-mueller', 'steffen-hoffmann'
    )
  ),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
