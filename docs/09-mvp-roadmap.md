# MVP Roadmap

## Sprint 0 — Foundations (week 1)
- Repo, CI, Vercel, Supabase project.
- Schema + RLS + seed migration.
- Tailwind theme tokens, fonts, base UI primitives.

## Sprint 1 — Calc engine + Simulator (week 2)
- `lib/calc/*` pure functions + unit tests.
- `/simulator` form + results table.
- `/api/simulate` route.

## Sprint 2 — Auth + Workspaces (week 3)
- Supabase Auth flows (login, signup, magic link, logout).
- `(app)` shell with sidebar/topbar.
- `/dashboard` skeleton with KPIs.

## Sprint 3 — Projects (week 4)
- `/projects` list, `/projects/[id]` detail.
- Save / duplicate / archive.
- Simulation history per project.

## Sprint 4 — Compare + AI (week 5)
- `/compare` reference table & country profile pages.
- `/api/ai-recommend` with Anthropic / fallback heuristic.
- AI card on project detail.

## Sprint 5 — Admin + Polish (week 6)
- `/admin` country & category CRUD.
- Audit log writes.
- Empty states, loading states, mobile QA.
- Marketing landing + pricing.

## Sprint 6 — Beta launch (week 7)
- Onboard 10 design partners.
- Add usage limits per plan.
- Stripe billing (post-MVP).

## Acceptance criteria for MVP "done"
- A new user can sign up, run a 6-country simulation, save it as a project, and get an AI recommendation in < 90s.
- Admins can edit country data and changes are reflected immediately in new simulations.
- All data access is gated by RLS — verified by automated test that another org cannot read a project.
- Lighthouse > 90 on landing & dashboard.
