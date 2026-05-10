"use client";
import { Badge } from "@/components/ui/badge";
import type { CountryResult } from "@/lib/types";
import { formatDays, formatPct, formatUsd } from "@/lib/utils";

const COLS = [
  { key: "country", label: "Country" },
  { key: "fob", label: "FOB" },
  { key: "ship", label: "Ship" },
  { key: "duty", label: "Duty" },
  { key: "vat", label: "VAT" },
  { key: "landed", label: "Landed" },
  { key: "retail", label: "Retail" },
  { key: "dtc", label: "DTC" },
  { key: "ws", label: "Wholesale" },
  { key: "lead", label: "Lead" },
  { key: "score", label: "Score" },
];

export function ResultsTable({
  results,
  recommended,
}: {
  results: CountryResult[];
  recommended: string | null;
}) {
  return (
    <div className="overflow-auto rounded-2xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-elevated/40 text-left text-xs uppercase tracking-wide text-muted">
            {COLS.map((c) => (
              <th key={c.key} className="px-3 py-2.5 font-medium whitespace-nowrap">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr
              key={r.country_code}
              className="border-b last:border-0 border-border hover:bg-elevated/40"
            >
              <td className="px-3 py-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-subtle">{r.country_code}</span>
                  <span className="font-medium">{r.country_name}</span>
                  {r.country_code === recommended ? (
                    <Badge variant="accent">Recommended</Badge>
                  ) : null}
                  {!r.moq_ok ? (
                    <Badge variant="warning">MOQ {r.moq}</Badge>
                  ) : null}
                </div>
              </td>
              <td className="px-3 py-3 tabular-nums">{formatUsd(r.fob_unit_usd)}</td>
              <td className="px-3 py-3 tabular-nums">{formatUsd(r.shipping_unit_usd)}</td>
              <td className="px-3 py-3 tabular-nums">{formatUsd(r.duty_unit_usd)}</td>
              <td className="px-3 py-3 tabular-nums">{formatUsd(r.vat_unit_usd)}</td>
              <td className="px-3 py-3 tabular-nums font-medium">{formatUsd(r.landed_unit_usd)}</td>
              <td className="px-3 py-3 tabular-nums">{formatUsd(r.suggested_retail_usd)}</td>
              <td className="px-3 py-3 tabular-nums">{formatPct(r.dtc_margin_pct)}</td>
              <td className="px-3 py-3 tabular-nums">{formatPct(r.wholesale_margin_pct)}</td>
              <td className="px-3 py-3 tabular-nums">{formatDays(r.total_lead_days)}</td>
              <td className="px-3 py-3">
                <ScoreBar value={r.score} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScoreBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2 min-w-[110px]">
      <div className="h-1.5 flex-1 rounded-full bg-elevated overflow-hidden">
        <div
          className="h-full bg-accent"
          style={{ width: `${Math.round(value * 100)}%` }}
        />
      </div>
      <span className="text-xs tabular-nums w-8 text-right">
        {Math.round(value * 100)}
      </span>
    </div>
  );
}
