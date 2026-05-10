import type { Country } from "@/lib/types";
import { destinationRegion } from "./shipping";

export type LandedBreakdown = {
  fob_unit_usd: number;
  shipping_unit_usd: number;
  duty_unit_usd: number;
  vat_unit_usd: number;
  landed_unit_usd: number;
};

export function landedCost(args: {
  country: Country;
  fob_unit_usd: number;
  shipping_unit_usd: number;
  destination: string;
}): LandedBreakdown {
  const { country, fob_unit_usd, shipping_unit_usd, destination } = args;
  const region = destinationRegion(destination);

  const dutyRate =
    region === "US" ? country.customs_rate_us :
    region === "EU" ? country.customs_rate_eu :
    country.customs_rate_eu;

  const dutiableBase = fob_unit_usd + shipping_unit_usd;
  const duty_unit_usd = dutiableBase * dutyRate;

  const vatRate = region === "EU" ? country.vat_rate_eu : 0;
  const vat_unit_usd = (dutiableBase + duty_unit_usd) * vatRate;

  const landed_unit_usd = fob_unit_usd + shipping_unit_usd + duty_unit_usd + vat_unit_usd;

  return {
    fob_unit_usd: round2(fob_unit_usd),
    shipping_unit_usd: round2(shipping_unit_usd),
    duty_unit_usd: round2(duty_unit_usd),
    vat_unit_usd: round2(vat_unit_usd),
    landed_unit_usd: round2(landed_unit_usd),
  };
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
