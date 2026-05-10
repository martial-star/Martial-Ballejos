# Pricing

Three tiers + a usage-based agency tier.

| Tier | Price | Simulations / mo | Saved projects | Seats | AI recs | Admin export |
|---|---|---|---|---|---|---|
| **Free** | €0 | 5 | 3 | 1 | — | — |
| **Starter** | €29 / mo | 50 | 25 | 2 | ✓ | — |
| **Pro** | €79 / mo | Unlimited | Unlimited | 5 | ✓ | ✓ CSV / PDF |
| **Agency** | €249 / mo + €15 / seat | Unlimited | Unlimited | 10+ | ✓ | ✓ + white-label |

Add-ons:
- Extra seats — €12 / seat / mo.
- Custom country dataset (your own factory rates) — €99 / mo.
- API access (Pro and above) — included.

Annual: 2 months free.

## Plan gates (in code)
The `plan` column on `organizations` is read by middleware. Gates:
- `simulations_per_month` quota check before `/api/simulate` saves.
- Save-as-project blocked when `projects.count >= plan.max_projects`.
- AI recommendation 402 if plan is `free`.
- Admin export blocked unless plan is `pro` or `agency`.

## Free → paid triggers
- "You've used 3 of 5 free simulations this month."
- "Save more than 3 projects with Starter."
- "Unlock the AI sourcing copilot."
