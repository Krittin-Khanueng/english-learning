create extension if not exists "pgcrypto";

create table units (
  id uuid primary key default gen_random_uuid(),
  phase smallint not null,
  order_index smallint not null,
  slug text unique not null,
  title_th text not null,
  title_en text not null,
  description_th text,
  created_at timestamptz not null default now()
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references units(id) on delete cascade,
  order_index smallint not null,
  slug text unique not null,
  title_th text not null,
  goal_th text not null,
  content jsonb not null,
  created_at timestamptz not null default now()
);

create table vocab (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references lessons(id) on delete cascade,
  order_index smallint not null default 0,
  word_en text not null,
  meaning_th text not null,
  example_en text,
  example_th text,
  part_of_speech text,
  unique (lesson_id, word_en)
);

create table progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references lessons(id) on delete cascade,
  status text not null default 'not_started'
    check (status in ('not_started','in_progress','completed')),
  score smallint,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table srs_cards (
  user_id uuid not null references auth.users(id) on delete cascade,
  vocab_id uuid not null references vocab(id) on delete cascade,
  repetitions smallint not null default 0,
  interval_days integer not null default 0,
  ease real not null default 2.5,
  due_date date not null default current_date,
  last_reviewed_at timestamptz,
  primary key (user_id, vocab_id)
);

create table daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  lessons_done smallint not null default 0,
  cards_reviewed smallint not null default 0,
  minutes smallint not null default 0,
  primary key (user_id, activity_date)
);

create index srs_cards_due_idx on srs_cards (user_id, due_date);
create index lessons_unit_idx on lessons (unit_id, order_index);
