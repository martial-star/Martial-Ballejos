# Atlas — Product Specification

## 1. Product summary
Atlas is a SaaS platform that helps fashion brands compare manufacturing options across countries before sending RFQs to suppliers. Users define a product (category, materials, target unit cost, volume), pick countries, and Atlas computes landed cost, lead time, MOQ feasibility, and target retail/wholesale margins for each option, then ranks them.

Positioning: "Decide where to make it — before you talk to a single supplier."

## 2. Target users
- **Independent fashion / streetwear brands** running 2–6 collections/year, sourcing from 1–3 countries.
- **Early-stage clothing startups** evaluating their first production run (50–500 units).
- **Sourcing agencies & consultants** who need to present options to multiple brand clients.
- **DTC operators** moving from small-batch to scale and re-evaluating regions.

## 3. Core jobs to be done
1. "Tell me what a hoodie I want to sell at $120 actually costs to land in my warehouse if I make it in Portugal vs. Turkey vs. China."
2. "Show me the country whose lead time fits my drop calendar without killing my margin."
3. "Save 5 versions of this product simulation so I can compare them with my co-founder."
4. "Recommend the right country given my style, MOQ, and price ceiling."

## 4. MVP feature set
| # | Feature | Description |
|---|---|---|
| 1 | Auth | Supabase email/password + magic link. |
| 2 | Dashboard | KPIs, recent projects, suggested countries, quick-start templates. |
| 3 | Product simulator | Form for category, weight, materials, FOB target, qty, destination. |
| 4 | Country comparison | Side-by-side table for 6 launch countries with sortable columns. |
| 5 | Shipping estimator | Air / sea / road, weight + volume → cost & transit days. |
| 6 | Customs/tax estimator | HS-category × destination duty + VAT lookup. |
| 7 | Margin calculator | Landed cost → suggested retail (configurable markup), wholesale, DTC margins. |
| 8 | Saved projects | CRUD on simulations, share-by-link, duplicate. |
| 9 | AI recommendations | Given inputs, recommend top 2 countries with reasoning. |

## 5. Launch countries (MVP)
China, Portugal, Morocco, Turkey, India, Tunisia.
Each row: avg MOQ, avg production lead time (days), avg shipping lead time to EU/US (days), customs rate to EU/US, production pricing index (China = 1.0).

## 6. Non-goals (MVP)
- Direct supplier discovery / RFQ messaging.
- Real-time freight quotes from carriers (we use static estimators).
- Payment / escrow.
- Mobile native apps (responsive web only).

## 7. Success metrics
- Activation: % of signups who run ≥1 simulation in first session (target 60%).
- Retention: weekly returning users at week 4 (target 25%).
- Conversion: free → paid trial conversion (target 5%).
- Quality: % of simulations saved as projects (target 35%).

## 8. Risks & mitigations
- **Cost data accuracy** → data is "directional" not contractual; clearly labeled, sourced, dated.
- **AI hallucinations** → recommendations grounded in our own country dataset, not free-form.
- **Multi-tenant data leaks** → strict Postgres RLS by `org_id`, server-only service role.
