# Backend Architecture

## Layers
1. **Edge / API routes (Next.js)** — request validation (Zod), auth check, delegate to service.
2. **Services (`lib/`)** — pure functions for the calc engine; thin wrappers around Supabase queries.
3. **Postgres (Supabase)** — source of truth; RLS does authorization.
4. **Background jobs** *(post-MVP)* — Supabase Edge Functions for async AI recommendations and email digests.

## Auth
- Supabase Auth (email/password + magic link).
- Session is read on the server via `@supabase/ssr` (`createServerClient`) for SSR + Route Handlers.
- A `requireUser()` helper redirects unauthenticated callers in protected layouts.
- `requireAdmin()` checks `profiles.role IN ('owner','admin')`.

## Multi-tenancy
- Every user belongs to one `organizations` row.
- DB trigger on `auth.users` insert provisions a default org and a `profiles` row.
- All app tables carry `org_id`; RLS policies enforce `org_id = current_org()`.
- A SQL function `current_org()` reads `auth.uid()` and returns the caller's org.

## API surface
| Method | Path | Purpose |
|---|---|---|
| POST | `/api/simulate` | Run calc engine (no DB write). |
| GET | `/api/projects` | List projects for caller's org. |
| POST | `/api/projects` | Create project + simulation snapshot. |
| GET | `/api/projects/[id]` | Read one project + simulations. |
| PATCH | `/api/projects/[id]` | Rename / archive / update notes. |
| DELETE | `/api/projects/[id]` | Soft delete (status=archived). |
| POST | `/api/ai-recommend` | Run AI recommendation; cache in `ai_recommendations`. |
| GET/POST/PATCH/DELETE | `/api/admin/countries` | Admin-only country CRUD. |

## Validation
All inputs validated with Zod schemas in `lib/validators.ts`. Reject early with HTTP 400 + structured error.

## Error handling
- API responses follow `{ ok: true, data }` / `{ ok: false, error: { code, message } }`.
- Server logs structured JSON. Client toasts on `ok: false`.

## Observability
- Vercel logs for the edge runtime.
- Supabase logs for DB queries.
- (Post-MVP) PostHog for product analytics, Sentry for error reporting.

## Deployment
- Vercel for Next.js (preview per PR, prod from `main`).
- Supabase project per environment (dev / staging / prod) with migrations applied via CI.
- Secrets in Vercel env (anon key, service role, AI key).
