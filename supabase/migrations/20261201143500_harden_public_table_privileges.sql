-- Enforce strict least-privilege grants on all public website tables:
-- public visitors (anon & authenticated) can strictly SELECT rows allowed by RLS,
-- with no INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, or TRIGGER privileges.
revoke insert, update, delete, truncate, references, trigger on
  public.job_openings,
  public.key_brands,
  public.selected_works,
  public.team_departments,
  public.team_members
from anon, authenticated, public;

grant usage on schema public to anon, authenticated;

grant select on
  public.job_openings,
  public.key_brands,
  public.selected_works,
  public.team_departments,
  public.team_members
to anon, authenticated;

grant all on
  public.job_openings,
  public.key_brands,
  public.selected_works,
  public.team_departments,
  public.team_members
to service_role;
