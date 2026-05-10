# Frontend Structure

Next.js 14 App Router · TypeScript · Tailwind · Server Components by default.

```
src/
  app/
    layout.tsx                  # root, fonts, theme
    page.tsx                    # marketing landing
    globals.css
    pricing/page.tsx
    (auth)/
      layout.tsx                # centered narrow shell
      login/page.tsx
      signup/page.tsx
    (app)/
      layout.tsx                # sidebar + topbar shell, auth-gated
      dashboard/page.tsx
      simulator/page.tsx
      compare/page.tsx
      compare/[code]/page.tsx
      projects/page.tsx
      projects/[id]/page.tsx
      settings/page.tsx
    admin/
      layout.tsx                # admin-only gate
      page.tsx                  # countries tab default
    api/
      simulate/route.ts
      projects/route.ts
      projects/[id]/route.ts
      ai-recommend/route.ts
      admin/countries/route.ts
  components/
    ui/                         # primitives (button, input, card, table, badge, dialog)
    layout/                     # sidebar, topbar, page-header
    landing/                    # hero, feature-grid, comparison-preview, footer
    simulator/                  # input-form, results-table, country-picker
    compare/                    # country-card, country-table
    projects/                   # project-card, project-list
    admin/                      # countries-table, etc.
  lib/
    supabase/
      client.ts                 # browser client
      server.ts                 # server client (cookies)
      service.ts                # service role (server only)
    calc/
      landed-cost.ts
      margin.ts
      shipping.ts
      score.ts
      simulate.ts               # orchestrator
    data/
      countries.ts              # seed data
      categories.ts
    ai/
      recommend.ts
    auth/
      session.ts                # getSession, requireUser, requireAdmin
    utils.ts
    types.ts
```

## Conventions
- Server Components for data fetching. Client Components only when interactive.
- Calc engine is pure TypeScript — no DB calls — so it runs on server, client, and tests identically.
- All forms use `<form action={serverAction}>` or fetch to `/api/*` — never both.
- Tailwind tokens defined as CSS variables in `globals.css` so dark mode is one class flip.
- No global state library; use URL params + Server Components for shareable state.
