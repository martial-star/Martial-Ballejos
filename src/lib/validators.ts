import { z } from "zod";
import { COUNTRY_CODES } from "@/lib/data/countries";
import { CATEGORIES } from "@/lib/data/categories";

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];
const countryEnum = z.enum(COUNTRY_CODES as [string, ...string[]]);

export const simulationInputSchema = z.object({
  category_slug: z.enum(categorySlugs),
  weight_g: z.number().int().positive().max(5000),
  fob_target_usd: z.number().positive().max(2000),
  quantity: z.number().int().positive().max(100000),
  destination: z.string().length(2).toUpperCase(),
  retail_markup: z.number().positive().max(10),
  country_codes: z.array(countryEnum).min(1).max(20),
});

export const projectCreateSchema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(2000).optional().nullable(),
  simulation: simulationInputSchema,
});

export const projectPatchSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  description: z.string().max(2000).optional().nullable(),
  status: z.enum(["draft", "active", "archived"]).optional(),
});

export const aiRecommendSchema = z.object({
  simulation_id: z.string().uuid(),
});

export type SimulationInputT = z.infer<typeof simulationInputSchema>;
