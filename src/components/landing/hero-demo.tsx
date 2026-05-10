"use client";
import { useMemo, useState } from "react";
import { runSimulation } from "@/lib/calc/simulate";
import { COUNTRY_CODES } from "@/lib/data/countries";
import { formatPct, formatUsd } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { CountryCode } from "@/lib/types";

export function HeroDemo() {
  const [qty, setQty] = useState(500);
  const [fob, setFob] = useState(14);

  const sim = useMemo(
    () =>
      runSimulation({
        category_slug: "hoodie",
        weight_g: 550,
        fob_target_usd: fob,
        quantity: qty,
        destination: "FR",
        retail_markup: 3.5,
        country_codes: COUNTRY_CODES as CountryCode[],
      }),
    [qty, fob]
  );

  return (
    <div className="rounded-2xl border border-border bg-surface/80 backdrop-blur shadow-card overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3 text-xs text-muted">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
          Live demo
        </div>
        <div className="hidden md:flex items-center gap-3">
          <label className="flex items-center gap-1.5">
            Qty
            <input
              type="number"
              value={qty}
              min={50}
              max={5000}
              step={50}
              onChange={(e) => setQty(Number(e.target.value || 0))}
              className="w-20 rounded-md border border-border bg-elevated/40 px-2 py-1 text-text"
            />
          </label>
          <label className="flex items-center gap-1.5">
            FOB $
            <input
              type="number"
              value={fob}
              min={2}
              max={100}
              step={0.5}
              onChange={(e) => setFob(Number(e.target.value || 0))}
              className="w-20 rounded-md border border-border bg-elevated/40 px-2 py-1 text-text"
            />
          </label>
          <span>Hoodie · ship to FR</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border">
        {sim.results.map((r, i) => (
          <div key={r.country_code} className="bg-surface p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-subtle">#{i + 1}</span>
                <span className="font-medium">{r.country_name}</span>
              </div>
              {i === 0 ? <Badge variant="accent">Best</Badge> : null}
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight">
              {formatUsd(r.landed_unit_usd)}
            </div>
            <div className="mt-1 text-xs text-muted">
              landed · {r.total_lead_days}d · {formatPct(r.dtc_margin_pct)} DTC
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
