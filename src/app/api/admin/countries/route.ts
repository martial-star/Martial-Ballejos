import { NextResponse } from "next/server";
import { z } from "zod";
import { getProfile } from "@/lib/auth/session";
import { createServiceClient } from "@/lib/supabase/service";
import { err, ok } from "@/lib/utils";

const countrySchema = z.object({
  code: z.string().length(2).toUpperCase(),
  name: z.string().min(1),
  region: z.string().min(1),
  avg_moq: z.number().int().nonnegative(),
  avg_production_lead_days: z.number().int().nonnegative(),
  avg_shipping_lead_days_eu: z.number().int().nonnegative(),
  avg_shipping_lead_days_us: z.number().int().nonnegative(),
  customs_rate_eu: z.number().min(0).max(1),
  customs_rate_us: z.number().min(0).max(1),
  vat_rate_eu: z.number().min(0).max(1),
  pricing_index: z.number().positive(),
  notes: z.string().optional().nullable(),
});

async function requireAdminProfile() {
  const p = await getProfile();
  if (!p) return null;
  if (p.role !== "owner" && p.role !== "admin") return null;
  return p;
}

export async function GET() {
  const p = await requireAdminProfile();
  if (!p) return NextResponse.json(err("forbidden", "Admin only"), { status: 403 });
  const svc = createServiceClient();
  const { data, error } = await svc.from("countries").select("*").order("name");
  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  return NextResponse.json(ok(data));
}

export async function POST(req: Request) {
  const p = await requireAdminProfile();
  if (!p) return NextResponse.json(err("forbidden", "Admin only"), { status: 403 });
  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json(err("validation_error", "Invalid JSON"), { status: 400 });
  }
  const parsed = countrySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(err("validation_error", "Invalid", parsed.error.flatten()), { status: 400 });
  }
  const svc = createServiceClient();
  const { data, error } = await svc
    .from("countries")
    .upsert(parsed.data, { onConflict: "code" })
    .select("*")
    .single();
  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  return NextResponse.json(ok(data));
}

export async function DELETE(req: Request) {
  const p = await requireAdminProfile();
  if (!p) return NextResponse.json(err("forbidden", "Admin only"), { status: 403 });
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) return NextResponse.json(err("validation_error", "Missing code"), { status: 400 });
  const svc = createServiceClient();
  const { error } = await svc.from("countries").delete().eq("code", code.toUpperCase());
  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  return NextResponse.json(ok({ deleted: true }));
}
