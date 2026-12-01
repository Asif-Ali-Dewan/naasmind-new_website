-- Ensure anon & authenticated roles have schema usage and table-level SELECT
-- on all public website tables (required alongside RLS policies).
grant usage on schema public to anon, authenticated;

grant select on
  public.job_openings,
  public.key_brands,
  public.selected_works,
  public.team_departments,
  public.team_members
to anon, authenticated;

-- Ensure UPDATE and DELETE events propagate reliably over Supabase Realtime.
alter table public.job_openings replica identity full;
alter table public.key_brands replica identity full;
alter table public.selected_works replica identity full;
alter table public.team_departments replica identity full;
alter table public.team_members replica identity full;
