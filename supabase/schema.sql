-- لوحة الأبطال العامة: درب طويق | TUWAIQ TRAIL
-- شغّلي هذا الملف كاملًا مرة واحدة في Supabase ← SQL Editor ← Run.
-- آمن للتشغيل أكثر من مرة، ويحدّث الجدول القديم (من نسخة README السابقة) بدون حذف نتائجه.

create table if not exists public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  score int not null check (score between 0 and 3000),
  coins int not null check (coins between 0 and 200),
  time_sec int not null check (time_sec between 1 and 7200),
  character text not null check (character in ('boy', 'girl')),
  win boolean not null default false,
  created_at timestamptz not null default now()
);

-- رقم فريد لكل نتيجة يولّده جهاز اللاعب: يمنع تكرار نفس النتيجة عند إعادة الإرسال بعد انقطاع الإنترنت
alter table public.scores add column if not exists client_id uuid;
-- المرحلة (للمراحل القادمة). النتائج القديمة تُحسب للمرحلة الأولى
alter table public.scores add column if not exists level_id text not null default 'level1';

create unique index if not exists scores_client_id_key on public.scores (client_id);
create index if not exists scores_level_rank on public.scores (level_id, score desc, time_sec asc);

alter table public.scores drop constraint if exists scores_level_id_check;
alter table public.scores add constraint scores_level_id_check check (level_id ~ '^[a-z0-9_-]{1,32}$');

-- الصلاحيات: أي لاعب يقرأ ويضيف فقط (لا تعديل ولا حذف)
-- (مشاريع Supabase الجديدة لا تعطي هذه الصلاحية تلقائيًا)
grant select, insert on public.scores to anon, authenticated;
alter table public.scores enable row level security;
drop policy if exists "anyone can read scores" on public.scores;
create policy "anyone can read scores" on public.scores for select using (true);
drop policy if exists "anyone can add a score" on public.scores;
create policy "anyone can add a score" on public.scores for insert with check (client_id is not null);
