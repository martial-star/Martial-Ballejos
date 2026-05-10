import type { CountryResult } from "@/lib/types";

// Higher is better. Weights tuned for an indie brand persona that values
// margin and lead-time roughly equally, with a small penalty for MOQ misses.
export function scoreCountry(
  result: Omit<CountryResult, "score">,
  context: { allLandedUsd: number[]; allLeadDays: number[] }
): number {
  const minLanded = Math.min(...context.allLandedUsd);
  const maxLanded = Math.max(...context.allLandedUsd);
  const minLead = Math.min(...context.allLeadDays);
  const maxLead = Math.max(...context.allLeadDays);

  const costScore = invNorm(result.landed_unit_usd, minLanded, maxLanded); // 1 = cheapest
  const leadScore = invNorm(result.total_lead_days, minLead, maxLead);     // 1 = fastest
  const marginScore = clamp01(result.dtc_margin_pct);                      // 0..1

  const moqPenalty = result.moq_ok ? 0 : 0.15;

  const raw = 0.45 * costScore + 0.30 * leadScore + 0.25 * marginScore - moqPenalty;
  return Math.max(0, Math.min(1, round3(raw)));
}

function invNorm(value: number, min: number, max: number) {
  if (max === min) return 1;
  return clamp01(1 - (value - min) / (max - min));
}
function clamp01(n: number) { return Math.max(0, Math.min(1, n)); }
function round3(n: number) { return Math.round(n * 1000) / 1000; }
