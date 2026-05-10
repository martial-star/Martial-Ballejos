export type CountryCode = "CN" | "PT" | "MA" | "TR" | "IN" | "TN";

export type Region = "EU" | "US" | "UK";

export type Country = {
  code: CountryCode;
  name: string;
  region: string;
  avg_moq: number;
  avg_production_lead_days: number;
  avg_shipping_lead_days_eu: number;
  avg_shipping_lead_days_us: number;
  customs_rate_eu: number;
  customs_rate_us: number;
  vat_rate_eu: number;
  pricing_index: number;
  notes?: string;
};

export type ProductCategory = {
  slug: string;
  name: string;
  hs_code: string;
  default_weight_g: number;
  reference_fob_usd: number; // baseline for the calc engine
};

export type SimulationInputs = {
  category_slug: string;
  weight_g: number;
  fob_target_usd: number;
  quantity: number;
  destination: string; // ISO-2 destination country
  retail_markup: number; // e.g. 3.5
  country_codes: CountryCode[];
};

export type CountryResult = {
  country_code: CountryCode;
  country_name: string;
  fob_unit_usd: number;
  shipping_unit_usd: number;
  duty_unit_usd: number;
  vat_unit_usd: number;
  landed_unit_usd: number;
  suggested_retail_usd: number;
  dtc_margin_pct: number;
  wholesale_margin_pct: number;
  production_lead_days: number;
  shipping_lead_days: number;
  total_lead_days: number;
  moq: number;
  moq_ok: boolean;
  score: number;
};

export type SimulationOutput = {
  inputs: SimulationInputs;
  results: CountryResult[];
  recommended_country: CountryCode | null;
};

export type Plan = "free" | "starter" | "pro" | "agency";

export type Profile = {
  id: string;
  org_id: string;
  email: string;
  full_name: string | null;
  role: "owner" | "admin" | "member" | "viewer";
};

export type Project = {
  id: string;
  org_id: string;
  owner_id: string;
  name: string;
  description: string | null;
  status: "draft" | "active" | "archived";
  created_at: string;
  updated_at: string;
};

export type Simulation = {
  id: string;
  project_id: string;
  inputs: SimulationInputs;
  results: CountryResult[];
  recommended_country: CountryCode | null;
  created_at: string;
};

export type ApiOk<T> = { ok: true; data: T };
export type ApiErr = { ok: false; error: { code: string; message: string; details?: unknown } };
export type ApiResponse<T> = ApiOk<T> | ApiErr;
