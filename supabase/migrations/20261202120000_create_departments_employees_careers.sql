-- Create master departments, employees, and careers tables with strict foreign key relations
create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  name text unique not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_departments_active_order
  on public.departments (is_active, sort_order);

insert into public.departments (id, sort_order, slug, name, is_active, created_at)
select id, sort_order, slug, name, is_active, created_at
from public.team_departments
on conflict (slug) do nothing;

insert into public.departments (sort_order, slug, name, is_active)
select
  10 + row_number() over (order by v.name),
  lower(regexp_replace(trim(v.name), '[^a-zA-Z0-9]+', '-', 'g')),
  trim(v.name),
  true
from (
  select distinct department as name from public.team_members
  union
  select distinct category as name from public.job_openings
) v
where not exists (
  select 1 from public.departments d where lower(d.name) = lower(trim(v.name))
);

create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  name text not null,
  role text not null,
  department_id uuid not null references public.departments(id) on update cascade on delete restrict,
  badge_label text,
  location text not null default 'Dhaka',
  experience_label text,
  bio text not null,
  skills text[] not null default '{}',
  avatar_url text,
  linkedin_url text,
  portfolio_url text,
  email text,
  accent text not null default '#00D664',
  accent_text text not null default '#111315',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_employees_published_order
  on public.employees (is_published, sort_order);

create index if not exists idx_employees_department_id
  on public.employees (department_id);

insert into public.employees (
  id, sort_order, slug, name, role, department_id, badge_label, location,
  experience_label, bio, skills, avatar_url, linkedin_url, portfolio_url,
  email, accent, accent_text, is_published, created_at
)
select
  m.id, m.sort_order, m.slug, m.name, m.role, d.id, m.badge_label, m.location,
  m.experience_label, m.bio, m.skills, m.avatar_url, m.linkedin_url, m.portfolio_url,
  m.email, m.accent, m.accent_text, m.is_published, m.created_at
from public.team_members m
join public.departments d
  on lower(d.name) = lower(trim(m.department))
on conflict (slug) do nothing;

create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  title text not null,
  department_id uuid not null references public.departments(id) on update cascade on delete restrict,
  location text not null,
  job_type text not null default 'Full-time',
  level text not null,
  compensation text not null,
  about text not null,
  responsibilities text[] not null default '{}',
  qualifications text[] not null default '{}',
  accent text not null default '#00D664',
  accent_text text not null default '#111315',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_careers_active_order
  on public.careers (is_active, sort_order);

create index if not exists idx_careers_department_id
  on public.careers (department_id);

insert into public.careers (
  id, sort_order, slug, title, department_id, location, job_type, level,
  compensation, about, responsibilities, qualifications, accent, accent_text,
  is_active, created_at
)
select
  j.id, j.sort_order, j.slug, j.title, d.id, j.location, j.job_type, j.level,
  j.compensation, j.about, j.responsibilities, j.qualifications, j.accent, j.accent_text,
  j.is_active, j.created_at
from public.job_openings j
join public.departments d
  on lower(d.name) = lower(trim(j.category))
on conflict (slug) do nothing;

alter table public.departments enable row level security;
alter table public.employees enable row level security;
alter table public.careers enable row level security;

drop policy if exists "Public read departments" on public.departments;
create policy "Public read departments"
  on public.departments for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public read employees" on public.employees;
create policy "Public read employees"
  on public.employees for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public read careers" on public.careers;
create policy "Public read careers"
  on public.careers for select
  to anon, authenticated
  using (is_active = true);

grant usage on schema public to anon, authenticated;
grant select on public.departments, public.employees, public.careers to anon, authenticated;

alter table public.departments replica identity full;
alter table public.employees replica identity full;
alter table public.careers replica identity full;

do $$
declare
  t text;
begin
  foreach t in array array['departments', 'employees', 'careers'] loop
    if not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = t
    ) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
