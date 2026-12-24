-- 방명록
create table if not exists guest_messages (
  id bigserial primary key,
  name text not null,
  message text not null,
  created_at timestamptz default now()
);
alter table guest_messages enable row level security;
create policy "anyone can read" on guest_messages for select using (true);
create policy "anyone can insert" on guest_messages for insert with check (true);

-- RSVP
create table if not exists rsvp (
  id bigserial primary key,
  name text not null,
  phone text,
  attending boolean not null,
  meal boolean,
  guest_count integer default 1,
  message text,
  created_at timestamptz default now()
);
alter table rsvp enable row level security;
create policy "anyone can insert" on rsvp for insert with check (true);
