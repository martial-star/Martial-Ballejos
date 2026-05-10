# API Structure

All endpoints are JSON. Auth is the Supabase session cookie.

## `POST /api/simulate`
Run the calc engine. Stateless. No DB write.

**Request**
```json
{
  "category_slug": "hoodie",
  "weight_g": 550,
  "fob_target_usd": 14,
  "quantity": 500,
  "destination": "FR",
  "retail_markup": 3.5,
  "country_codes": ["CN","PT","MA","TR","IN","TN"]
}
```

**Response**
```json
{
  "ok": true,
  "data": {
    "inputs": { ... },
    "results": [
      {
        "country_code": "PT",
        "fob_unit_usd": 18.20,
        "shipping_unit_usd": 1.10,
        "duty_unit_usd": 2.34,
        "vat_unit_usd": 4.41,
        "landed_unit_usd": 26.05,
        "suggested_retail_usd": 91.18,
        "dtc_margin_pct": 0.71,
        "wholesale_margin_pct": 0.43,
        "production_lead_days": 35,
        "shipping_lead_days": 4,
        "moq": 200,
        "score": 0.81
      }
    ],
    "recommended_country": "PT"
  }
}
```

## `POST /api/projects`
Create a new project + first simulation atomically.
```json
{ "name": "Hoodie SS26", "simulation": { ...same as /simulate body... } }
```

## `GET /api/projects`
List projects in caller's org.

## `GET /api/projects/[id]`
Returns project + last 10 simulations.

## `PATCH /api/projects/[id]`
```json
{ "name": "...", "status": "archived", "description": "..." }
```

## `POST /api/ai-recommend`
```json
{ "simulation_id": "uuid" }
```
Returns `{ summary, picks: [{country_code, reason}] }`. Cached server-side.

## `*  /api/admin/countries`
Admin only. Standard CRUD on the `countries` table.

## Error codes
| code | meaning |
|---|---|
| `auth_required` | 401 — no session |
| `forbidden` | 403 — wrong role / wrong org |
| `validation_error` | 400 — Zod failure (`details` shows field paths) |
| `not_found` | 404 |
| `internal_error` | 500 |
