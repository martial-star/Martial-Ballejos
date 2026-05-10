import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { runSimulation } from "@/lib/calc/simulate";
import { projectCreateSchema } from "@/lib/validators";
import { err, ok } from "@/lib/utils";
import { getProfile } from "@/lib/auth/session";

export async function GET() {
  const supabase = createClient();
  const profile = await getProfile();
  if (!profile) return NextResponse.json(err("auth_required", "Sign in to continue"), { status: 401 });

  const { data, error } = await supabase
    .from("projects")
    .select("*, simulations(*)")
    .order("updated_at", { ascending: false });

  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  return NextResponse.json(ok(data));
}

export async function POST(req: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json(err("auth_required", "Sign in to continue"), { status: 401 });

  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json(err("validation_error", "Invalid JSON"), { status: 400 });
  }
  const parsed = projectCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      err("validation_error", "Invalid payload", parsed.error.flatten()),
      { status: 400 }
    );
  }

  const supabase = createClient();
  const sim = runSimulation(parsed.data.simulation as any);

  const { data: project, error: projectErr } = await supabase
    .from("projects")
    .insert({
      org_id: profile.org_id,
      owner_id: profile.id,
      name: parsed.data.name,
      description: parsed.data.description ?? null,
    })
    .select("*")
    .single();

  if (projectErr || !project) {
    return NextResponse.json(err("internal_error", projectErr?.message ?? "Insert failed"), { status: 500 });
  }

  const { error: simErr } = await supabase.from("simulations").insert({
    project_id: project.id,
    inputs: sim.inputs,
    results: sim.results,
    recommended_country: sim.recommended_country,
  });

  if (simErr) {
    return NextResponse.json(err("internal_error", simErr.message), { status: 500 });
  }

  return NextResponse.json(ok(project));
}
