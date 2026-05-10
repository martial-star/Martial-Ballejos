# Database Architecture

PostgreSQL on Supabase. Multi-tenant by `org_id`. Row Level Security on every user-data table.

## Tables

### `organizations`
Tenant container. One per brand/agency.
- `id uuid pk`
- `name text`
- `slug text unique`
- `plan text` — `free | starter | pro | agency`
- `created_at timestamptz`

### `profiles`
Mirrors `auth.users`. One row per user.
- `id uuid pk` (= `auth.users.id`)
- `org_id uuid → organizations.id`
- `email text`
- `full_name text`
- `role text` — `owner | admin | member | viewer`
- `created_at timestamptz`

### `countries`
Reference data, admin-editable.
- `code text pk` — ISO-2
- `name text`
- `region text`
- `avg_moq int`
- `avg_production_lead_days int`
- `avg_shipping_lead_days_eu int`
- `avg_shipping_lead_days_us int`
- `customs_rate_eu numeric` — 0..1 (apparel default)
- `customs_rate_us numeric`
- `vat_rate_eu numeric`
- `pricing_index numeric` — relative to China = 1.0
- `notes text`

### `product_categories`
HS-aligned.
- `id uuid pk`
- `slug text unique` — `t-shirt`, `hoodie`, `jeans`, etc.
- `name text`
- `hs_code text`
- `default_weight_g int`

### `projects`
Saved simulation, the user's working unit.
- `id uuid pk`
- `org_id uuid → organizations.id`
- `owner_id uuid → profiles.id`
- `name text`
- `description text`
- `status text` — `draft | active | archived`
- `created_at timestamptz`
- `updated_at timestamptz`

### `simulations`
A snapshot of inputs + computed outputs. Multiple per project.
- `id uuid pk`
- `project_id uuid → projects.id`
- `inputs jsonb` — category, weight_g, fob_target, quantity, destination, retail_markup, etc.
- `results jsonb` — per-country breakdown (landed_cost, retail, margins, lead times, score).
- `recommended_country text` — country code.
- `created_at timestamptz`

### `ai_recommendations`
Cached AI output for a simulation.
- `id uuid pk`
- `simulation_id uuid → simulations.id`
- `summary text`
- `picks jsonb` — top 2 countries + reasoning
- `model text`
- `created_at timestamptz`

### `audit_logs` (admin)
- `id uuid pk`
- `actor_id uuid`
- `action text`
- `entity text`
- `entity_id uuid`
- `metadata jsonb`
- `created_at timestamptz`

## RLS strategy
- `organizations` — readable to members of the org.
- `profiles` — self-readable; org admins can read others in same org.
- `projects`, `simulations`, `ai_recommendations` — visible only when `org_id` matches caller's `profiles.org_id`.
- `countries`, `product_categories` — readable by all authenticated users; writable by service role only.

## Indexes
- `projects(org_id, updated_at desc)`
- `simulations(project_id, created_at desc)`
- `profiles(org_id)`

## Migration files
All schema lives in `supabase/migrations/` and is reproducible from scratch.
