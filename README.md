# Atlas

A SaaS platform for fashion brands to compare manufacturing options across countries before sending RFQs. Compares unit cost, shipping, customs, lead times, MOQ, and resulting DTC / wholesale margins for 6 launch countries (China, Portugal, Morocco, Turkey, India, Tunisia).

## Stack
- **Next.js 14** (App Router, Server Components, Route Handlers)
- **TypeScript**, **Tailwind CSS**
- **Supabase** (Postgres + Auth + RLS)
- **Vercel** for hosting
- Optional **Anthropic API** for the AI sourcing copilot

## Getting started

```bash
pnpm install            # or npm install / yarn
cp .env.example .env.local
# fill SUPABASE_* keys
pnpm dev
```

Apply the SQL migration to your Supabase project:

```bash
# either via the Supabase CLI:
supabase db reset

# or paste supabase/migrations/0001_init.sql into the Supabase SQL editor.
```

## Project layout
See [`docs/05-frontend-structure.md`](docs/05-frontend-structure.md).

## Documentation
- [01 Product spec](docs/01-product-spec.md)
- [02 Database architecture](docs/02-database-architecture.md)
- [03 User flows](docs/03-user-flows.md)
- [04 Wireframes](docs/04-wireframes.md)
- [05 Frontend structure](docs/05-frontend-structure.md)
- [06 Backend architecture](docs/06-backend-architecture.md)
- [07 API structure](docs/07-api-structure.md)
- [08 Supabase schema](docs/08-supabase-schema.md)
- [09 MVP roadmap](docs/09-mvp-roadmap.md)
- [10 Landing copy](docs/10-landing-copy.md)
- [11 Pricing](docs/11-pricing.md)
- [12 Business model](docs/12-business-model.md)
