import type { ProductCategory } from "@/lib/types";

export const CATEGORIES: ProductCategory[] = [
  { slug: "t-shirt",  name: "T-shirt",  hs_code: "6109", default_weight_g: 180, reference_fob_usd: 4.5 },
  { slug: "hoodie",   name: "Hoodie",   hs_code: "6110", default_weight_g: 550, reference_fob_usd: 14 },
  { slug: "jeans",    name: "Jeans",    hs_code: "6203", default_weight_g: 650, reference_fob_usd: 18 },
  { slug: "jacket",   name: "Jacket",   hs_code: "6201", default_weight_g: 900, reference_fob_usd: 32 },
  { slug: "shirt",    name: "Shirt",    hs_code: "6205", default_weight_g: 250, reference_fob_usd: 9 },
  { slug: "dress",    name: "Dress",    hs_code: "6204", default_weight_g: 350, reference_fob_usd: 12 },
  { slug: "shorts",   name: "Shorts",   hs_code: "6203", default_weight_g: 280, reference_fob_usd: 8 },
  { slug: "knitwear", name: "Knitwear", hs_code: "6110", default_weight_g: 480, reference_fob_usd: 17 },
];

export const CATEGORIES_BY_SLUG: Record<string, ProductCategory> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
);

export function getCategory(slug: string): ProductCategory {
  return CATEGORIES_BY_SLUG[slug] ?? CATEGORIES_BY_SLUG["hoodie"]!;
}
