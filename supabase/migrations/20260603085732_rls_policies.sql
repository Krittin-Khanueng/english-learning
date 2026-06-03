alter table units enable row level security;
alter table lessons enable row level security;
alter table vocab enable row level security;
alter table progress enable row level security;
alter table srs_cards enable row level security;
alter table daily_activity enable row level security;

-- Content: any authenticated user may read (writes happen via service/secret key only)
create policy content_read_units on units
  for select to authenticated using (true);
create policy content_read_lessons on lessons
  for select to authenticated using (true);
create policy content_read_vocab on vocab
  for select to authenticated using (true);

-- Per-user data: full access to own rows only
create policy own_progress on progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy own_srs on srs_cards
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy own_activity on daily_activity
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
