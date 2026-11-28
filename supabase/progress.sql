-- ============================================================
-- مزامنة تقدّم اللاعب برمز التقدّم (js/profile.js)
-- شغّليه مرة واحدة في Supabase → SQL Editor. آمن لإعادة التشغيل.
-- - الجدول مقفل تمامًا: لا قراءة ولا كتابة مباشرة من المتصفح.
-- - الوصول فقط عبر دالتين، والرمز يُحفظ مُشفّرًا (SHA-256) لا نصًا.
-- ============================================================
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.player_progress (
  code_hash  text primary key,
  name       text not null default '',
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.player_progress enable row level security;
revoke all on public.player_progress from anon, authenticated;

create or replace function public.get_progress(p_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if p_code is null or upper(p_code) !~ '^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$' then return null; end if;
  return (select data from public.player_progress
          where code_hash = encode(extensions.digest(upper(p_code), 'sha256'), 'hex'));
end $$;

create or replace function public.put_progress(p_code text, p_name text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if p_code is null or upper(p_code) !~ '^[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$' then return false; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or pg_column_size(p_data) > 32768 then return false; end if;
  insert into public.player_progress (code_hash, name, data, updated_at)
  values (encode(extensions.digest(upper(p_code), 'sha256'), 'hex'), left(coalesce(p_name, ''), 16), p_data, now())
  on conflict (code_hash) do update
    set name = excluded.name, data = excluded.data, updated_at = now();
  return true;
end $$;

revoke all on function public.get_progress(text) from public;
revoke all on function public.put_progress(text, text, jsonb) from public;
grant execute on function public.get_progress(text) to anon, authenticated;
grant execute on function public.put_progress(text, text, jsonb) to anon, authenticated;
