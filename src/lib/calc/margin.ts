export type MarginBreakdown = {
  suggested_retail_usd: number;
  dtc_margin_pct: number;
  wholesale_margin_pct: number;
};

// Wholesale price ≈ retail / 2.2 (industry standard keystone-ish)
const WHOLESALE_DIVISOR = 2.2;

export function marginsFromLanded(landed_unit_usd: number, retail_markup: number): MarginBreakdown {
  const retail = landed_unit_usd * retail_markup;
  const wholesale = retail / WHOLESALE_DIVISOR;
  const dtc_margin = retail > 0 ? (retail - landed_unit_usd) / retail : 0;
  const wholesale_margin = wholesale > 0 ? (wholesale - landed_unit_usd) / wholesale : 0;
  return {
    suggested_retail_usd: round2(retail),
    dtc_margin_pct: clamp01(round4(dtc_margin)),
    wholesale_margin_pct: clamp01(round4(wholesale_margin)),
  };
}

function round2(n: number) { return Math.round(n * 100) / 100; }
function round4(n: number) { return Math.round(n * 10000) / 10000; }
function clamp01(n: number) { return Math.max(-1, Math.min(1, n)); }
