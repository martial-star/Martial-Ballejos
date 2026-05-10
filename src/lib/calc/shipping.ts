import type { Country } from "@/lib/types";

const BASE_SEA_USD_PER_KG: Record<string, number> = {
  CN: 1.6, IN: 1.5, TR: 1.0, MA: 0.9, PT: 0.7, TN: 0.9,
};
const BASE_AIR_USD_PER_KG: Record<string, number> = {
  CN: 5.5, IN: 5.0, TR: 3.5, MA: 3.2, PT: 2.6, TN: 3.0,
};

export function destinationRegion(destination: string): "EU" | "US" | "OTHER" {
  const eu = new Set([
    "FR","DE","IT","ES","PT","NL","BE","SE","DK","FI","IE","AT","PL",
    "CZ","HU","RO","GR","LU","SK","SI","HR","BG","EE","LV","LT","MT","CY",
  ]);
  if (destination === "US") return "US";
  if (eu.has(destination)) return "EU";
  return "OTHER";
}

export function shippingUnitCost(country: Country, weight_g: number, destination: string): number {
  const region = destinationRegion(destination);
  const sea = BASE_SEA_USD_PER_KG[country.code] ?? 1.2;
  const air = BASE_AIR_USD_PER_KG[country.code] ?? 4.0;
  const blended = region === "US" ? sea * 0.7 + air * 0.3 : sea * 0.85 + air * 0.15;
  const kg = weight_g / 1000;
  return Math.max(0.4, blended * kg);
}

export function shippingLeadDays(country: Country, destination: string): number {
  const region = destinationRegion(destination);
  return region === "US" ? country.avg_shipping_lead_days_us : country.avg_shipping_lead_days_eu;
}
