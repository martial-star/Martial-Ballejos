import { COUNTRIES } from "@/lib/data/countries";
import type {
  CountryCode,
  CountryResult,
  SimulationInputs,
  SimulationOutput,
} from "@/lib/types";
import { landedCost } from "./landed-cost";
import { marginsFromLanded } from "./margin";
import { scoreCountry } from "./score";
import { shippingLeadDays, shippingUnitCost } from "./shipping";

export function runSimulation(input: SimulationInputs): SimulationOutput {
  const codes: CountryCode[] = (
    input.country_codes && input.country_codes.length > 0
      ? input.country_codes
      : (Object.keys(COUNTRIES) as CountryCode[])
  );

  // FOB per country = target FOB × (country pricing index / China index = 1)
  const partial = codes.map((code) => {
    const c = COUNTRIES[code];
    const fob = round2(input.fob_target_usd * c.pricing_index);
    const ship = round2(shippingUnitCost(c, input.weight_g, input.destination));
    const landed = landedCost({
      country: c,
      fob_unit_usd: fob,
      shipping_unit_usd: ship,
      destination: input.destination,
    });
    const margins = marginsFromLanded(landed.landed_unit_usd, input.retail_markup);
    const ship_lead = shippingLeadDays(c, input.destination);
    const total_lead = c.avg_production_lead_days + ship_lead;

    return {
      country_code: c.code,
      country_name: c.name,
      fob_unit_usd: landed.fob_unit_usd,
      shipping_unit_usd: landed.shipping_unit_usd,
      duty_unit_usd: landed.duty_unit_usd,
      vat_unit_usd: landed.vat_unit_usd,
      landed_unit_usd: landed.landed_unit_usd,
      suggested_retail_usd: margins.suggested_retail_usd,
      dtc_margin_pct: margins.dtc_margin_pct,
      wholesale_margin_pct: margins.wholesale_margin_pct,
      production_lead_days: c.avg_production_lead_days,
      shipping_lead_days: ship_lead,
      total_lead_days: total_lead,
      moq: c.avg_moq,
      moq_ok: input.quantity >= c.avg_moq,
    };
  });

  const ctx = {
    allLandedUsd: partial.map((p) => p.landed_unit_usd),
    allLeadDays: partial.map((p) => p.total_lead_days),
  };

  const results: CountryResult[] = partial
    .map((p) => ({ ...p, score: scoreCountry(p, ctx) }))
    .sort((a, b) => b.score - a.score);

  const recommended_country = results[0]?.country_code ?? null;

  return {
    inputs: input,
    results,
    recommended_country,
  };
}

function round2(n: number) { return Math.round(n * 100) / 100; }
