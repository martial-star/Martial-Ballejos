# Wireframes (ASCII)

## Landing `/`
```
┌──────────────────────────────────────────────────────────────┐
│  Atlas         Product  Pricing  Docs            Login  Start│
├──────────────────────────────────────────────────────────────┤
│                                                              │
│   Decide where to make it.                                   │
│   Before you talk to a single supplier.                      │
│                                                              │
│   Compare manufacturing cost, lead time and landed margin    │
│   across 6 countries in 30 seconds.                          │
│                                                              │
│   [ Start free ]   [ See a sample comparison ]               │
│                                                              │
│   ┌─────────── live demo widget ─────────────────────────┐   │
│   │  Hoodie · 500u · $40 FOB · ship to FR               │   │
│   │  [PT 18.20]  [TR 17.40]  [MA 16.10]  [CN 14.60]     │   │
│   └─────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

## Dashboard `/dashboard`
```
┌─sidebar─┬───────────────────────────────────────────────────┐
│ Atlas   │  Hi, Sarah — let's source.                        │
│         │                                                   │
│ Home    │  ┌─KPI──┐ ┌─KPI──┐ ┌─KPI──┐ ┌─KPI──┐              │
│ New sim │  │Saved │ │ Avg  │ │ Best │ │ Lead │              │
│ Projects│  │ proj │ │margin│ │ ctry │ │ days │              │
│ Compare │  │  12  │ │ 62%  │ │  PT  │ │  21  │              │
│         │  └──────┘ └──────┘ └──────┘ └──────┘              │
│ Settings│                                                   │
│         │  Recent projects                  [+ New]         │
│         │  ┌────────────────────────────────────────────┐   │
│         │  │ Hoodie SS26      PT 65%  · updated 2d ago │   │
│         │  │ Tee organic      MA 71%  · updated 4d ago │   │
│         │  └────────────────────────────────────────────┘   │
└─────────┴───────────────────────────────────────────────────┘
```

## Simulator `/simulator`
```
┌─sidebar─┬───────────────────────────────────────────────────┐
│         │  New simulation                                   │
│         │  ┌─Inputs─────────────┐  ┌─Result preview──────┐  │
│         │  │ Category  [Hoodie] │  │  PT  $18.20  62%   │  │
│         │  │ Weight    [550 g]  │  │  TR  $17.40  64%   │  │
│         │  │ FOB tgt   [ $14 ]  │  │  MA  $16.10  68%   │  │
│         │  │ Qty       [ 500 ]  │  │  CN  $14.60  71%   │  │
│         │  │ Destination [FR]   │  │  IN  $13.80  72%   │  │
│         │  │ Retail mkup[3.5x]  │  │  TN  $15.90  68%   │  │
│         │  │ Countries  [6]     │  └─────────────────────┘  │
│         │  │ [ Run comparison ] │                           │
│         │  └────────────────────┘  [ Save as project ]      │
└─────────┴───────────────────────────────────────────────────┘
```

## Comparison results
Sortable columns: Country, FOB, Shipping, Duty+VAT, Landed, Retail, DTC margin, Wholesale margin, Lead time, Score.
Each row clickable → drawer with full breakdown.

## Project detail `/projects/[id]`
- Header: name + status pill + actions (Duplicate, Archive, Share).
- Tabs: Overview · Simulations · Notes.
- AI recommendation card pinned at top.

## Admin `/admin`
- Tabs: Countries, Categories, Users, Audit.
- Each tab: data table with inline edit + add/delete.
