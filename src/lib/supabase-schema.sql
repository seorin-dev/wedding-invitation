-- 방명록
create table if not exists guest_messages (
  id bigserial primary key,
  name text not null,
  message text not null,
  password_hash text,           -- btoa(4자리 비밀번호), 삭제 인증용
  created_at timestamptz default now()
);

-- 기존 테이블에 컬럼 추가 시:
-- alter table guest_messages add column if not exists password_hash text;
alter table guest_messages enable row level security;
create policy "anyone can read" on guest_messages for select using (true);
create policy "anyone can insert" on guest_messages for insert with check (true);

-- guest_photos 버킷
INSERT INTO storage.buckets (id, name, public)
  VALUES ('guest-photos', 'guest-photos', false)
  ON CONFLICT DO NOTHING;

-- 하객 업로드 허용
CREATE POLICY "Anyone can upload guest photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'guest-photos');

-- 조회 허용 (운영환경에서는 auth.role()='authenticated' 로 제한 권장)
CREATE POLICY "Anyone can view guest photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'guest-photos');

-- RSVP
create table if not exists rsvp (
  id bigserial primary key,
  name text not null,
  phone text,
  attending boolean,          -- true=참석, false=불참, null=미정
  meal boolean,
  guest_count integer default 1,
  message text,
  source text default 'ko',   -- 'ko' | 'en'
  after_party text,            -- 'yes' | 'no' | 'unsure' (en only)
  accommodation boolean,       -- (en only)
  dietary text,                -- dietary restrictions (en only)
  created_at timestamptz default now()
);
alter table rsvp enable row level security;
create policy "anyone can insert" on rsvp for insert with check (true);

-- 기존 테이블에 컬럼 추가 시:
-- alter table rsvp add column if not exists source text default 'ko';
-- alter table rsvp add column if not exists after_party text;
-- alter table rsvp add column if not exists accommodation boolean;
-- alter table rsvp add column if not exists dietary text;
