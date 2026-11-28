-- ============================================================
-- تقدّم اللاعبين المسجّلين بحساب (Google / Apple) — js/auth.js + js/profile.js
-- شغّليه مرة واحدة في Supabase → SQL Editor. آمن لإعادة التشغيل.
-- كل لاعب يقرأ ويكتب تقدّمه هو فقط (حسب حسابه)، والجدول مقفل عن أي وصول مباشر.
-- ============================================================
create table if not exists public.player_accounts (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  name       text not null default '',
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.player_accounts enable row level security;
revoke all on public.player_accounts from anon, authenticated;

create or replace function public.get_my_progress()
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return null; end if;
  return (select data from public.player_accounts where user_id = auth.uid());
end $$;

create or replace function public.put_my_progress(p_name text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return false; end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' or pg_column_size(p_data) > 32768 then return false; end if;
  insert into public.player_accounts (user_id, name, data, updated_at)
  values (auth.uid(), left(coalesce(p_name, ''), 16), p_data, now())
  on conflict (user_id) do update set name = excluded.name, data = excluded.data, updated_at = now();
  return true;
end $$;

revoke all on function public.get_my_progress() from public, anon;
revoke all on function public.put_my_progress(text, jsonb) from public, anon;
grant execute on function public.get_my_progress() to authenticated;
grant execute on function public.put_my_progress(text, jsonb) to authenticated;
