-- Social media links shown in the footer bar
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

alter table public.social_links enable row level security;

drop policy if exists "Public read social_links" on public.social_links;
create policy "Public read social_links"
  on public.social_links for select
  to anon, authenticated
  using (is_active = true);

grant usage on schema public to anon, authenticated;
grant select on public.social_links to anon, authenticated;

alter table public.social_links replica identity full;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'social_links'
  ) then
    alter publication supabase_realtime add table public.social_links;
  end if;
end $$;

insert into public.social_links (sort_order, slug, label, href, icon_key)
values
  (1, 'linkedin', 'LinkedIn', 'https://www.linkedin.com/company/naasmind', 'linkedin'),
  (2, 'instagram', 'Instagram', 'https://www.instagram.com/naasmind', 'instagram'),
  (3, 'facebook', 'Facebook', 'https://www.facebook.com/naasmind', 'facebook'),
  (4, 'x', 'X', 'https://x.com/naasmind', 'x'),
  (5, 'dribbble', 'Dribbble', 'https://dribbble.com/naasmind', 'dribbble')
on conflict (slug) do nothing;
