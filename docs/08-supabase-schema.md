# Supabase Schema

The full schema lives in `supabase/migrations/0001_init.sql`. Highlights:

## Tables
`organizations`, `profiles`, `countries`, `product_categories`, `projects`, `simulations`, `ai_recommendations`, `audit_logs`.

## Helpers (SQL functions)
- `current_org() returns uuid` — caller's org_id (security definer).
- `is_admin() returns boolean` — caller has `owner` or `admin` role.
- `touch_updated_at()` trigger function — bumps `updated_at` on update.
- `handle_new_user()` — provisions org + profile when a new auth.users row is inserted.

## RLS policies (summary)
| table | who can read | who can write |
|---|---|---|
| `organizations` | members of the org | service role |
| `profiles` | self + same org | self update only |
| `projects` | same org | same org members |
| `simulations` | via parent project's org | via parent project's org |
| `ai_recommendations` | via parent simulation's org | via parent simulation's org |
| `countries` | all authenticated | service role |
| `product_categories` | all authenticated | service role |
| `audit_logs` | admin only | service role |

## Seed
Seeds the 6 launch countries and 8 product categories.

## How to apply
Local Supabase CLI:
```bash
supabase db reset       # applies migrations + seed
```
Or via the Supabase SQL editor: paste contents of `0001_init.sql` once.
