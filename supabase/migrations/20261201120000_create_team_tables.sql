-- Team Departments (Filter bar controls) & Team Members (Directory cards)
create table if not exists public.team_departments (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  name text unique not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_team_departments_active_order
  on public.team_departments (is_active, sort_order);

alter table public.team_departments enable row level security;

drop policy if exists "Public read team_departments" on public.team_departments;
create policy "Public read team_departments"
  on public.team_departments for select
  using (is_active = true);

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'team_departments'
  ) then
    alter publication supabase_realtime add table public.team_departments;
  end if;
end $$;

insert into public.team_departments (sort_order, slug, name)
values
  (1, 'leadership', 'Leadership'),
  (2, 'design', 'Design'),
  (3, 'engineering', 'Engineering'),
  (4, 'product', 'Product'),
  (5, 'motion-3d', 'Motion & 3D')
on conflict (slug) do nothing;

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  name text not null,
  role text not null,
  department text not null,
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

create index if not exists idx_team_members_published_order
  on public.team_members (is_published, sort_order);

alter table public.team_members enable row level security;

drop policy if exists "Public read team_members" on public.team_members;
create policy "Public read team_members"
  on public.team_members for select
  using (is_published = true);

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'team_members'
  ) then
    alter publication supabase_realtime add table public.team_members;
  end if;
end $$;

insert into public.team_members (sort_order, slug, name, role, department, location, bio, skills, accent, accent_text)
values
  (1, 'zahin-mahmud', 'Zahin Mahmud', 'Founder & Managing Director', 'Leadership', 'Dhaka', 'Guides product strategy, studio vision, and multi-market client partnerships across mobile apps, SaaS platforms, and digital brands.', array['Product Vision','Client Strategy','Venture Building'], '#00D664', '#111315'),
  (2, 'nayeem-ahmed', 'Md. Nayeem Ahmed', 'Lead Product & Interactive Engineer', 'Engineering', 'Dhaka', 'Architects high-speed React, TypeScript, and motion-driven web platforms with sharp attention to interaction craft and performance.', array['React & Next.js','TypeScript','Motion UI'], '#2563EB', '#FFFFFF'),
  (3, 'tanvir-hasan', 'Tanvir Hasan', 'Head of Mobile & Flutter', 'Engineering', 'Dhaka / Hybrid', 'Leads cross-platform iOS and Android development in Flutter, shipping resilient real-time consumer and mobility apps at 60fps.', array['Flutter & Dart','Realtime APIs','Mobile Architecture'], '#00D664', '#111315'),
  (4, 'farhana-rahman', 'Farhana Rahman', 'Principal UI/UX Designer', 'Design', 'Dhaka / Hybrid', 'Crafts intuitive user journeys, scalable Figma design systems, and clear interfaces for fintech, logistics, and SaaS teams.', array['Design Systems','Figma','UX Research'], '#2563EB', '#FFFFFF'),
  (5, 'rafiul-karim', 'Rafiul Karim', '3D & Motion Creative Lead', 'Motion & 3D', 'Dhaka / Remote', 'Directs tactile 3D product modeling, cinema-grade renders, and interactive Lottie micro-animations that make launches stand out.', array['Blender 3D','Motion Craft','Lottie UI'], '#F43F5E', '#FFFFFF'),
  (6, 'nadia-islam', 'Nadia Islam', 'Technical Product Manager', 'Product', 'Dhaka / Remote', 'Translates complex founder goals into structured roadmaps, crisp sprint cadences, and calm end-to-end product delivery.', array['Product Roadmaps','PRDs','Agile Delivery'], '#6366F1', '#FFFFFF'),
  (7, 'sabbir-hossain', 'Sabbir Hossain', 'Senior Backend & Cloud Engineer', 'Engineering', 'Remote', 'Builds reliable Postgres schemas, payment workflows, and low-latency API infrastructure engineered to scale cleanly.', array['Postgres & Supabase','Node.js','Cloud Ops'], '#0891B2', '#FFFFFF'),
  (8, 'tania-sultana', 'Tania Sultana', 'Senior Product Designer', 'Design', 'Dhaka', 'Shapes responsive web apps, mobile booking flows, and editorial visual systems balanced for speed and everyday readability.', array['UI Design','Prototyping','Design Tokens'], '#6366F1', '#FFFFFF')
on conflict (slug) do nothing;
