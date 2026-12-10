-- ============================================================================
-- Naasmind Website — Supabase Schema, RLS, Storage Bucket & Initial Seed Data
-- Run this entire script once in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. KEY BRANDS TABLE
create table if not exists public.key_brands (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  index_label text not null,
  title text not null,
  category text not null,
  year text not null default '2026',
  description text not null,
  stat text not null,
  bg text not null default '#DCFCE7',
  accent text not null default '#00D664',
  accent_text text not null default '#111315',
  image_url text not null,
  link_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. SELECTED WORKS TABLE
create table if not exists public.selected_works (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  index_label text not null,
  title text not null,
  project_type text not null default 'App',
  tagline text not null,
  accent text not null default '#00D664',
  surface_tint text not null default '#ECFDF5',
  preview_type text not null default 'laundry',
  image_url text,
  buy_url text,
  details_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. MASTER DEPARTMENTS TABLE (Required parent for both employees and careers)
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

-- 4. EMPLOYEES TABLE (Each employee must belong to an existing department)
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

-- 5. CAREERS TABLE (Each job opening must belong to an existing department)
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

-- 5B. SOCIAL LINKS TABLE (Editable links bar in footer)
create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  slug text unique not null,
  label text not null,
  href text not null,
  icon_key text not null default 'globe',
  icon_path text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_social_links_active_order
  on public.social_links (is_active, sort_order);

-- 5C. CONTACT SETTINGS TABLE (Editable email, phone/WhatsApp & office locations)
create table if not exists public.contact_settings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null default 'default',
  email text not null,
  phone_display text not null,
  whatsapp_number text not null,
  office_title text not null,
  office_address text not null,
  secondary_office_title text,
  secondary_office_address text,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 6. ENABLE ROW LEVEL SECURITY & READ-ONLY DATA API ACCESS
alter table public.key_brands enable row level security;
alter table public.selected_works enable row level security;
alter table public.departments enable row level security;
alter table public.employees enable row level security;
alter table public.careers enable row level security;
alter table public.social_links enable row level security;
alter table public.contact_settings enable row level security;

grant usage on schema public to anon, authenticated;
grant select on
  public.key_brands,
  public.selected_works,
  public.departments,
  public.employees,
  public.careers,
  public.social_links,
  public.contact_settings
to anon, authenticated;

drop policy if exists "Public read key_brands" on public.key_brands;
create policy "Public read key_brands"
  on public.key_brands for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public read selected_works" on public.selected_works;
create policy "Public read selected_works"
  on public.selected_works for select
  to anon, authenticated
  using (is_published = true);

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

drop policy if exists "Public read social_links" on public.social_links;
create policy "Public read social_links"
  on public.social_links for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public read contact_settings" on public.contact_settings;
create policy "Public read contact_settings"
  on public.contact_settings for select
  to anon, authenticated
  using (is_active = true);

-- 7. ENABLE REALTIME UPDATES
alter table public.key_brands replica identity full;
alter table public.selected_works replica identity full;
alter table public.departments replica identity full;
alter table public.employees replica identity full;
alter table public.careers replica identity full;
alter table public.social_links replica identity full;
alter table public.contact_settings replica identity full;

alter publication supabase_realtime add table public.key_brands;
alter publication supabase_realtime add table public.selected_works;
alter publication supabase_realtime add table public.departments;
alter publication supabase_realtime add table public.employees;
alter publication supabase_realtime add table public.careers;
alter publication supabase_realtime add table public.social_links;
alter publication supabase_realtime add table public.contact_settings;

-- 8. PUBLIC STORAGE BUCKET FOR IMAGES
insert into storage.buckets (id, name, public)
values ('website-media', 'website-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read website-media" on storage.objects;
create policy "Public read website-media"
  on storage.objects for select
  using (bucket_id = 'website-media');

-- 9. SEED INITIAL DATA (Safe to re-run)
insert into public.key_brands (sort_order, index_label, title, category, year, description, stat, bg, accent, accent_text, image_url)
select * from (values
  (1, '01', 'UltraWash', 'On-Demand App', '2026', 'Multi-store laundry pickup, live rider tracking & vendor suite.', '140+ Stores', '#DCFCE7', '#00D664', '#111315', '/images/project-mobile.jpg'),
  (2, '02', 'FinTrust', 'Fintech SaaS', '2026', 'Real-time treasury telemetry, multi-currency cards & instant payouts.', '1.8s Transfers', '#DBEAFE', '#2563EB', '#FFFFFF', '/images/project-dashboard.jpg'),
  (3, '03', 'FitHome', 'Health & 3D Motion', '2025', 'Adaptive home workouts powered by 3D form guides & wearable sync.', '92% Retention', '#FFEDD5', '#F97316', '#FFFFFF', '/images/hero-studio.jpg'),
  (4, '04', 'EV Charge', 'Smart Mobility', '2025', 'Live charging station map, smart routing & instant slot booking.', '140+ Cities', '#ECFEFF', '#0891B2', '#FFFFFF', '/images/studio-culture.jpg'),
  (5, '05', 'BahonX', 'Logistics SaaS', '2025', 'Automated dispatch, fleet routing & instant proof of delivery.', '38% Faster', '#F3E8FF', '#6366F1', '#FFFFFF', '/images/project-dashboard.jpg'),
  (6, '06', 'TravelMate', 'Travel Experience', '2024', 'Visual itinerary builder with one-tap stays and flight sync.', '60fps Fluid', '#FFE4E6', '#F43F5E', '#FFFFFF', '/images/project-mobile.jpg')
) as v(sort_order, index_label, title, category, year, description, stat, bg, accent, accent_text, image_url)
where not exists (select 1 from public.key_brands);

insert into public.selected_works (sort_order, slug, index_label, title, project_type, tagline, accent, surface_tint, preview_type, image_url)
values
  (1, 'ultrawash', '01', 'UltraWash', 'iOS & Android Apps', 'Multi-store laundry pickup, live order tracking & vendor suite.', '#00D664', '#ECFDF5', 'laundry', null),
  (2, 'fintrust', '02', 'FinTrust', 'SaaS & Web', 'Real-time treasury, multi-currency cards & instant payouts.', '#2563EB', '#EFF6FF', 'fintech', null),
  (3, 'ev-charge', '03', 'EV Charge', 'iOS & Android Apps', 'Live station availability, route planning & slot reservation.', '#0891B2', '#ECFEFF', 'ev', null),
  (4, 'fithome', '04', 'FitHome', 'App', 'Adaptive home workouts with 3D form guides & daily streaks.', '#EA580C', '#FFF7ED', 'fitness', null),
  (5, 'bahonx', '05', 'BahonX', 'SaaS', 'Automated dispatch, rider routing & instant proof of delivery.', '#059669', '#F0FDF4', 'logistics', null),
  (6, 'travelmate', '06', 'TravelMate', 'App', 'Visual itinerary builder with one-tap stays and flight sync.', '#0284C7', '#F0F9FF', 'travel', null)
on conflict (slug) do nothing;

insert into public.departments (sort_order, slug, name)
values
  (1, 'leadership', 'Leadership'),
  (2, 'design', 'Design'),
  (3, 'engineering', 'Engineering'),
  (4, 'product', 'Product'),
  (5, 'motion-3d', 'Motion & 3D'),
  (6, 'game', 'Game'),
  (7, 'development', 'Development'),
  (8, 'marketing', 'Marketing'),
  (9, 'content', 'Content')
on conflict (slug) do nothing;

insert into public.employees (sort_order, slug, name, role, department_id, location, bio, skills, accent, accent_text)
select v.sort_order, v.slug, v.name, v.role, d.id, v.location, v.bio, v.skills, v.accent, v.accent_text
from (values
  (1, 'zahin-mahmud', 'Zahin Mahmud', 'Founder & Managing Director', 'Leadership', 'Dhaka', 'Guides product strategy, studio vision, and multi-market client partnerships across mobile apps, SaaS platforms, and digital brands.', array['Product Vision','Client Strategy','Venture Building'], '#00D664', '#111315'),
  (2, 'nayeem-ahmed', 'Md. Nayeem Ahmed', 'Lead Product & Interactive Engineer', 'Engineering', 'Dhaka', 'Architects high-speed React, TypeScript, and motion-driven web platforms with sharp attention to interaction craft and performance.', array['React & Next.js','TypeScript','Motion UI'], '#2563EB', '#FFFFFF'),
  (3, 'tanvir-hasan', 'Tanvir Hasan', 'Head of Mobile & Flutter', 'Engineering', 'Dhaka / Hybrid', 'Leads cross-platform iOS and Android development in Flutter, shipping resilient real-time consumer and mobility apps at 60fps.', array['Flutter & Dart','Realtime APIs','Mobile Architecture'], '#00D664', '#111315'),
  (4, 'farhana-rahman', 'Farhana Rahman', 'Principal UI/UX Designer', 'Design', 'Dhaka / Hybrid', 'Crafts intuitive user journeys, scalable Figma design systems, and clear interfaces for fintech, logistics, and SaaS teams.', array['Design Systems','Figma','UX Research'], '#2563EB', '#FFFFFF'),
  (5, 'rafiul-karim', 'Rafiul Karim', '3D & Motion Creative Lead', 'Motion & 3D', 'Dhaka / Remote', 'Directs tactile 3D product modeling, cinema-grade renders, and interactive Lottie micro-animations that make launches stand out.', array['Blender 3D','Motion Craft','Lottie UI'], '#F43F5E', '#FFFFFF'),
  (6, 'nadia-islam', 'Nadia Islam', 'Technical Product Manager', 'Product', 'Dhaka / Remote', 'Translates complex founder goals into structured roadmaps, crisp sprint cadences, and calm end-to-end product delivery.', array['Product Roadmaps','PRDs','Agile Delivery'], '#6366F1', '#FFFFFF'),
  (7, 'sabbir-hossain', 'Sabbir Hossain', 'Senior Backend & Cloud Engineer', 'Engineering', 'Remote', 'Builds reliable Postgres schemas, payment workflows, and low-latency API infrastructure engineered to scale cleanly.', array['Postgres & Supabase','Node.js','Cloud Ops'], '#0891B2', '#FFFFFF'),
  (8, 'tania-sultana', 'Tania Sultana', 'Senior Product Designer', 'Design', 'Dhaka', 'Shapes responsive web apps, mobile booking flows, and editorial visual systems balanced for speed and everyday readability.', array['UI Design','Prototyping','Design Tokens'], '#6366F1', '#FFFFFF')
) as v(sort_order, slug, name, role, dept_name, location, bio, skills, accent, accent_text)
join public.departments d on d.name = v.dept_name
on conflict (slug) do nothing;

insert into public.careers (sort_order, slug, title, department_id, location, job_type, level, compensation, about, responsibilities, qualifications, accent, accent_text)
select v.sort_order, v.slug, v.title, d.id, v.location, v.job_type, v.level, v.compensation, v.about, v.responsibilities, v.qualifications, v.accent, v.accent_text
from (values
  (1, 'ui-ux-designer', 'Senior UI/UX & Product Designer', 'Design', 'Dhaka / Hybrid', 'Full-time', 'Senior (3+ yrs)', 'Competitive · Performance Bonus', 'Lead end-to-end product design across mobile apps, SaaS dashboards, and scalable Figma design systems for global clients.', array['Own user flows, wireframes, high-fidelity UI, and interactive prototypes from concept to launch.','Maintain and evolve multi-brand component libraries and design tokens in Figma.','Collaborate directly with Flutter, React, and 3D motion engineers during sprint handoffs.'], array['3+ years designing shipped mobile or SaaS web products with a strong portfolio.','Deep mastery of Figma, auto-layout systems, typography, and micro-interaction specs.','Clear communication skills and comfort presenting design rationale to stakeholders.'], '#2563EB', '#FFFFFF'),
  (2, '3d-motion-designer', '3D Motion & Visual Designer', 'Design', 'Dhaka / Remote', 'Full-time', 'Mid – Senior (2+ yrs)', 'Competitive · Gear Allowance', 'Craft tactile 3D product renders, brand motion identities, and 60fps launch visuals that give digital products a distinct edge.', array['Design and animate 3D assets, hero scenes, and product launch films.','Partner with frontend engineers to translate motion concepts into lightweight web animations.','Establish motion guidelines and visual language across client brand identities.'], array['2+ years in Blender, Cinema 4D, or After Effects with a reel of shipped work.','Understanding of real-time web 3D constraints (Three.js / WebGL / Lottie).','Strong eye for lighting, materials, pacing, and editorial composition.'], '#2563EB', '#FFFFFF'),
  (3, 'flutter-engineer', 'Senior Flutter & Mobile Engineer', 'Development', 'Dhaka / Hybrid', 'Full-time', 'Senior (3+ yrs)', 'Competitive · Annual Review', 'Architect native-feel iOS and Android applications with real-time tracking, smooth 60fps animations, and resilient state management.', array['Build and ship production Flutter apps with clean architecture and modular packages.','Integrate real-time APIs, maps, push notifications, and payment gateways.','Optimize app startup, frame rendering, and handle App Store & Play Store releases.'], array['3+ years building production mobile apps in Flutter & Dart.','Solid experience with state management (Riverpod/Bloc), REST/GraphQL, and native bridges.','Track record of shipping polished, high-retention consumer or on-demand apps.'], '#00D664', '#111315'),
  (4, 'fullstack-engineer', 'Full-Stack React & TypeScript Engineer', 'Development', 'Dhaka / Remote', 'Full-time', 'Mid – Senior (2+ yrs)', 'Competitive · Remote Flexibility', 'Build high-speed web platforms, interactive Motion UIs, and scalable backend APIs for global SaaS and enterprise products.', array['Develop responsive, accessible React & TypeScript interfaces with Tailwind and Motion.','Design and maintain backend services, databases, and third-party API integrations.','Ensure high Core Web Vitals, clean code reviews, and automated build reliability.'], array['2+ years with React, TypeScript, and modern Node.js or full-stack frameworks.','Strong grasp of CSS architecture, state management, and REST/SQL fundamentals.','Comfort working across both frontend polish and backend reliability.'], '#00D664', '#111315'),
  (5, 'product-manager', 'Technical Product Manager', 'Product', 'Dhaka / Remote', 'Full-time', 'Mid – Senior (3+ yrs)', 'Competitive · Leadership Track', 'Own product roadmaps from discovery workshops to App Store and web launches alongside our engineering and design teams.', array['Define PRDs, sprint priorities, and release milestones across multi-platform builds.','Run weekly client and stakeholder syncs to align scope, timeline, and product goals.','Track post-launch metrics and iterate on user feedback to drive retention.'], array['3+ years managing software or digital agency products from 0-to-1.','Ability to read technical architecture, API flows, and UX prototypes fluently.','Structured communication, sharp prioritization, and calm execution under deadlines.'], '#6366F1', '#FFFFFF'),
  (6, 'product-strategist', 'Product Strategist & UX Researcher', 'Product', 'Hybrid', 'Full-time', 'Mid-Level (2+ yrs)', 'Competitive · Research Budget', 'Translate complex business problems and user behaviors into clear product specs, usability benchmarks, and validation sprints.', array['Conduct user interviews, competitive audits, and usability testing sessions.','Synthesize insights into actionable product briefs, user journeys, and IA maps.','Support discovery workshops for new SaaS, fintech, and mobility ventures.'], array['2+ years in product strategy, UX research, or business analysis for digital products.','Experience turning qualitative and quantitative data into clear product decisions.','Strong analytical writing and workshop facilitation skills.'], '#6366F1', '#FFFFFF'),
  (7, 'growth-marketing-lead', 'Growth & Performance Marketing Lead', 'Marketing', 'Dhaka / Remote', 'Full-time', 'Senior (3+ yrs)', 'Competitive · Performance Incentives', 'Drive user acquisition, funnel optimization, and launch campaigns for our flagship SaaS platforms and consumer mobile apps.', array['Plan and execute multi-channel acquisition campaigns across search, social, and ASO.','Analyze conversion funnels, CAC/LTV, and retention cohorts to scale winning channels.','Collaborate with product and content teams on high-converting launch pages.'], array['3+ years in growth or performance marketing for SaaS or mobile applications.','Hands-on experience with analytics, A/B testing, SEO/ASO, and paid media.','Data-driven mindset paired with strong creative instincts.'], '#F43F5E', '#FFFFFF'),
  (8, 'brand-partnerships', 'Brand Partnerships & Outreach Specialist', 'Marketing', 'Remote', 'Full-time', 'Mid-Level (2+ yrs)', 'Base + Commission', 'Connect with global founders and enterprise teams across Asia, Europe, and North America to grow Naasmind studio partnerships.', array['Identify and qualify high-fit product and engineering partnership opportunities.','Craft tailored outreach sequences, pitch decks, and capability proposals.','Manage pipeline health and coordinate discovery calls with studio leads.'], array['2+ years in B2B partnerships, agency business development, or SaaS sales.','Excellent written and spoken English communication.','Self-starter who understands web, mobile, and product design value propositions.'], '#F43F5E', '#FFFFFF'),
  (9, 'product-copywriter', 'Technical & Product Copywriter', 'Content', 'Remote', 'Full-time', 'Mid-Level (2+ yrs)', 'Competitive · Flexible Hours', 'Write crisp UX microcopy, deep-dive case studies, launch narratives, and documentation that make complex technology feel human.', array['Author product case studies, landing page copy, and UX interface microcopy.','Interview engineers and designers to turn technical builds into clear stories.','Maintain consistent editorial tone across web, pitch decks, and product docs.'], array['2+ years writing for tech products, software studios, or SaaS brands.','Portfolio demonstrating clear, concise, jargon-free product storytelling.','Strong research habits and attention to rhythm and structure.'], '#0891B2', '#FFFFFF'),
  (10, 'video-content-creator', 'Social Media & Video Content Creator', 'Content', 'Dhaka', 'Full-time', 'Junior – Mid (1+ yrs)', 'Competitive · Studio Equipment', 'Produce short-form product reels, studio culture stories, and visual launch teasers that showcase our craft across social channels.', array['Script, shoot, and edit short-form product demos and behind-the-scenes studio reels.','Manage publishing calendars and community engagement across LinkedIn, Instagram, and X.','Partner with designers to keep every visual frame on-brand.'], array['1+ years creating engaging tech, design, or brand video content.','Proficiency in Premiere Pro, CapCut, or DaVinci Resolve plus basic motion graphics.','Strong sense of visual storytelling, pacing, and social trends.'], '#0891B2', '#FFFFFF')
) as v(sort_order, slug, title, dept_name, location, job_type, level, compensation, about, responsibilities, qualifications, accent, accent_text)
join public.departments d on d.name = v.dept_name
on conflict (slug) do nothing;

insert into public.social_links (sort_order, slug, label, href, icon_key)
values
  (1, 'linkedin', 'LinkedIn', 'https://www.linkedin.com/company/naasmindhq/', 'linkedin'),
  (2, 'instagram', 'Instagram', 'https://www.instagram.com/naasmind?lqvp=enNoaTZvNnE1MmNw', 'instagram'),
  (3, 'facebook', 'Facebook', 'https://www.facebook.com/share/1DnEfHRDcx/', 'facebook'),
  (4, 'x', 'X', 'https://x.com/naasmind', 'x'),
  (5, 'dribbble', 'Dribbble', 'https://dribbble.com/naasmind-ltd', 'dribbble')
on conflict (slug) do nothing;

insert into public.contact_settings (
  slug,
  email,
  phone_display,
  whatsapp_number,
  office_title,
  office_address,
  secondary_office_title,
  secondary_office_address
)
values (
  'default',
  'info@naasmind.com',
  '+880 1822 908830',
  '8801822908830',
  'Dhaka Studio',
  '2nd Floor, Jabbar Tower, Mirpur 13, Dhaka, Bangladesh',
  'Global Remote Hub',
  'Collaborating asynchronously across Asia, Europe, and North America'
)
on conflict (slug) do nothing;
