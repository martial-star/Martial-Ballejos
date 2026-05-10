-- Atlas — initial schema
-- Postgres / Supabase. Run in order.

-- ───────────────────────── extensions ─────────────────────────
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ───────────────────────── organizations ──────────────────────
create table if not exists public.organizations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  plan text not null default 'free' check (plan in ('free','starter','pro','agency')),
  created_at timestamptz not null default now()
);

-- ───────────────────────── profiles ───────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  org_id uuid not null references public.organizations(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'member' check (role in ('owner','admin','member','viewer')),
  created_at timestamptz not null default now()
);
create index if not exists profiles_org_id_idx on public.profiles(org_id);

-- ───────────────────────── reference: countries ───────────────
create table if not exists public.countries (
  code text primary key,
  name text not null,
  region text not null,
  avg_moq int not null default 300,
  avg_production_lead_days int not null default 45,
  avg_shipping_lead_days_eu int not null default 10,
  avg_shipping_lead_days_us int not null default 25,
  customs_rate_eu numeric(6,4) not null default 0.12,
  customs_rate_us numeric(6,4) not null default 0.165,
  vat_rate_eu numeric(6,4) not null default 0.20,
  pricing_index numeric(6,4) not null default 1.0,
  notes text,
  updated_at timestamptz not null default now()
);

-- ───────────────────────── reference: categories ──────────────
create table if not exists public.product_categories (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  hs_code text,
  default_weight_g int not null default 300
);

-- ───────────────────────── projects ───────────────────────────
create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete restrict,
  name text not null,
  description text,
  status text not null default 'active' check (status in ('draft','active','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists projects_org_updated_idx on public.projects(org_id, updated_at desc);

-- ───────────────────────── simulations ────────────────────────
create table if not exists public.simulations (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  inputs jsonb not null,
  results jsonb not null,
  recommended_country text references public.countries(code),
  created_at timestamptz not null default now()
);
create index if not exists simulations_project_idx on public.simulations(project_id, created_at desc);

-- ───────────────────────── ai_recommendations ─────────────────
create table if not exists public.ai_recommendations (
  id uuid primary key default uuid_generate_v4(),
  simulation_id uuid not null references public.simulations(id) on delete cascade,
  summary text not null,
  picks jsonb not null,
  model text not null,
  created_at timestamptz not null default now()
);

-- ───────────────────────── audit_logs ─────────────────────────
create table if not exists public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_id uuid,
  action text not null,
  entity text not null,
  entity_id uuid,
  metadata jsonb,
  created_at timestamptz not null default now()
);

-- ───────────────────────── helpers ────────────────────────────
create or replace function public.current_org() returns uuid
language sql stable security definer set search_path = public as $$
  select org_id from public.profiles where id = auth.uid()
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('owner','admin')
  )
$$;

-- updated_at trigger for projects
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists projects_touch_updated_at on public.projects;
create trigger projects_touch_updated_at
before update on public.projects
for each row execute function public.touch_updated_at();

-- ───────────────────── new-user provisioning ──────────────────
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  new_org_id uuid;
  base_slug text;
  final_slug text;
  attempt int := 0;
begin
  base_slug := lower(regexp_replace(split_part(new.email, '@', 1), '[^a-z0-9]+', '-', 'g'));
  final_slug := base_slug;
  while exists (select 1 from public.organizations where slug = final_slug) loop
    attempt := attempt + 1;
    final_slug := base_slug || '-' || attempt::text;
  end loop;

  insert into public.organizations (name, slug)
  values (coalesce(split_part(new.email, '@', 1), 'workspace') || ' workspace', final_slug)
  returning id into new_org_id;

  insert into public.profiles (id, org_id, email, full_name, role)
  values (new.id, new_org_id, new.email, new.raw_user_meta_data->>'full_name', 'owner');

  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ───────────────────────── RLS ────────────────────────────────
alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.simulations enable row level security;
alter table public.ai_recommendations enable row level security;
alter table public.countries enable row level security;
alter table public.product_categories enable row level security;
alter table public.audit_logs enable row level security;

-- organizations: caller can read their own org
drop policy if exists "org self-read" on public.organizations;
create policy "org self-read" on public.organizations
for select using (id = public.current_org());

-- profiles: read self + same org
drop policy if exists "profile self-read" on public.profiles;
create policy "profile self-read" on public.profiles
for select using (id = auth.uid() or org_id = public.current_org());

drop policy if exists "profile self-update" on public.profiles;
create policy "profile self-update" on public.profiles
for update using (id = auth.uid()) with check (id = auth.uid());

-- projects
drop policy if exists "projects org read" on public.projects;
create policy "projects org read" on public.projects
for select using (org_id = public.current_org());

drop policy if exists "projects org write" on public.projects;
create policy "projects org write" on public.projects
for insert with check (org_id = public.current_org() and owner_id = auth.uid());

drop policy if exists "projects org update" on public.projects;
create policy "projects org update" on public.projects
for update using (org_id = public.current_org()) with check (org_id = public.current_org());

drop policy if exists "projects org delete" on public.projects;
create policy "projects org delete" on public.projects
for delete using (org_id = public.current_org());

-- simulations: same org via parent project
drop policy if exists "sims org read" on public.simulations;
create policy "sims org read" on public.simulations
for select using (
  exists (select 1 from public.projects p where p.id = simulations.project_id and p.org_id = public.current_org())
);

drop policy if exists "sims org write" on public.simulations;
create policy "sims org write" on public.simulations
for insert with check (
  exists (select 1 from public.projects p where p.id = simulations.project_id and p.org_id = public.current_org())
);

-- ai_recommendations: via parent simulation
drop policy if exists "ai org read" on public.ai_recommendations;
create policy "ai org read" on public.ai_recommendations
for select using (
  exists (
    select 1 from public.simulations s
    join public.projects p on p.id = s.project_id
    where s.id = ai_recommendations.simulation_id and p.org_id = public.current_org()
  )
);

drop policy if exists "ai org write" on public.ai_recommendations;
create policy "ai org write" on public.ai_recommendations
for insert with check (
  exists (
    select 1 from public.simulations s
    join public.projects p on p.id = s.project_id
    where s.id = ai_recommendations.simulation_id and p.org_id = public.current_org()
  )
);

-- countries / categories: read by all authenticated users
drop policy if exists "countries auth read" on public.countries;
create policy "countries auth read" on public.countries
for select using (auth.role() = 'authenticated');

drop policy if exists "categories auth read" on public.product_categories;
create policy "categories auth read" on public.product_categories
for select using (auth.role() = 'authenticated');

-- audit_logs: admin only read
drop policy if exists "audit admin read" on public.audit_logs;
create policy "audit admin read" on public.audit_logs
for select using (public.is_admin());

-- ───────────────────────── seed data ──────────────────────────
insert into public.countries (code, name, region, avg_moq, avg_production_lead_days, avg_shipping_lead_days_eu, avg_shipping_lead_days_us, customs_rate_eu, customs_rate_us, vat_rate_eu, pricing_index, notes) values
  ('CN','China','Asia',500,40,28,30,0.12,0.165,0.20,1.00,'Largest capacity, lowest unit cost, longer logistics.'),
  ('PT','Portugal','Europe',150,35,3,12,0.00,0.165,0.23,1.55,'Premium quality, short EU lead time, no EU duty.'),
  ('MA','Morocco','Africa',300,30,5,18,0.00,0.165,0.20,1.20,'Fast EU access via FTA, strong on knit and denim.'),
  ('TR','Turkey','Europe / Asia',300,28,6,16,0.00,0.165,0.20,1.30,'Strong vertical mills, fast turnaround.'),
  ('IN','India','Asia',500,45,22,28,0.12,0.165,0.20,0.95,'Cotton specialist, competitive on woven and printed.'),
  ('TN','Tunisia','Africa',200,32,5,20,0.00,0.165,0.20,1.15,'EU-FTA, premium denim and tailored.')
on conflict (code) do update set
  name = excluded.name,
  region = excluded.region,
  avg_moq = excluded.avg_moq,
  avg_production_lead_days = excluded.avg_production_lead_days,
  avg_shipping_lead_days_eu = excluded.avg_shipping_lead_days_eu,
  avg_shipping_lead_days_us = excluded.avg_shipping_lead_days_us,
  customs_rate_eu = excluded.customs_rate_eu,
  customs_rate_us = excluded.customs_rate_us,
  vat_rate_eu = excluded.vat_rate_eu,
  pricing_index = excluded.pricing_index,
  notes = excluded.notes,
  updated_at = now();

insert into public.product_categories (slug, name, hs_code, default_weight_g) values
  ('t-shirt','T-shirt','6109',180),
  ('hoodie','Hoodie','6110',550),
  ('jeans','Jeans','6203',650),
  ('jacket','Jacket','6201',900),
  ('shirt','Shirt','6205',250),
  ('dress','Dress','6204',350),
  ('shorts','Shorts','6203',280),
  ('knitwear','Knitwear','6110',480)
on conflict (slug) do nothing;
