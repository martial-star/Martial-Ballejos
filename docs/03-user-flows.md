# User Flows

## A. First-run (signup → first simulation)
1. Lands on `/` (marketing).
2. Clicks "Start free" → `/signup`.
3. Email + password, or magic link. On submit → Supabase creates `auth.users` row.
4. DB trigger creates `organizations` (named "<email>'s workspace") + `profiles` row, role=`owner`.
5. Redirect to `/onboarding`: "What do you make?" (category multiselect) + "Where do you sell?" (region).
6. Lands on `/dashboard` with a pre-filled "Try a sample simulation" CTA.
7. Clicks → `/simulator?template=hoodie` with defaults. Picks 3 countries. Clicks "Compare".
8. Sees results. Clicks "Save as project" → modal → project saved → redirect `/projects/[id]`.

## B. Returning user — new product simulation
1. `/dashboard` → "New simulation" → `/simulator`.
2. Fills form (or duplicates a previous project).
3. Selects countries from multi-select chips (default: all 6).
4. Submits → results table renders inline.
5. Optional: clicks "Get AI recommendation" → `/api/ai-recommend` returns top 2 with reasoning.
6. Saves to existing project or creates a new one.

## C. Project review
1. `/projects` list view, sortable by updated_at.
2. Click a project → `/projects/[id]`: shows latest simulation, history of simulations, project notes.
3. Duplicate → opens simulator pre-filled.
4. Archive → moves out of default list.

## D. Country comparison (standalone)
1. `/compare` shows full country reference table.
2. User can sort, filter by region, and click a country to see its profile (`/compare/[code]`).

## E. Admin
1. `/admin` accessible only to users with `role=admin` in `profiles` (separate from org role).
2. Tabs: Countries (CRUD), Categories (CRUD), Users, Audit log.

## F. Auth edge cases
- Logged out user hitting `/dashboard` → redirected to `/login?next=/dashboard`.
- Logged in user hitting `/login` → redirected to `/dashboard`.
- Email-confirmation pending → friendly screen with "Resend".
