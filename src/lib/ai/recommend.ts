import type { CountryResult, SimulationOutput } from "@/lib/types";
import { COUNTRIES } from "@/lib/data/countries";

export type AiRecommendation = {
  summary: string;
  picks: { country_code: string; reason: string }[];
  model: string;
};

// Heuristic recommender used when no AI API key is configured.
// Picks top 2 by score and writes deterministic, grounded reasons.
export function heuristicRecommendation(sim: SimulationOutput): AiRecommendation {
  const top = sim.results.slice(0, 2);
  const picks = top.map((r) => ({
    country_code: r.country_code,
    reason: reasonFor(r),
  }));
  const summary = summaryFor(sim, top);
  return { summary, picks, model: "heuristic-v1" };
}

function reasonFor(r: CountryResult): string {
  const parts: string[] = [];
  parts.push(`landed at $${r.landed_unit_usd.toFixed(2)} per unit`);
  parts.push(`${r.total_lead_days} days end-to-end`);
  parts.push(`${Math.round(r.dtc_margin_pct * 100)}% DTC margin at the suggested retail`);
  if (!r.moq_ok) parts.push(`MOQ ${r.moq} — your order is below the country's typical floor`);
  const meta = COUNTRIES[r.country_code]?.notes;
  return `${meta ? meta + " " : ""}${capitalize(parts.join(", "))}.`;
}

function summaryFor(sim: SimulationOutput, top: CountryResult[]): string {
  if (top.length === 0) return "No countries selected.";
  const best = top[0]!;
  const tag = sim.inputs.category_slug.replace("-", " ");
  return `For your ${sim.inputs.quantity}-unit ${tag} run shipping to ${sim.inputs.destination}, ${best.country_name} comes out ahead on a blend of cost, lead time and margin.`;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
