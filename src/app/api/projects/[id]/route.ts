import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { projectPatchSchema } from "@/lib/validators";
import { err, ok } from "@/lib/utils";
import { getProfile } from "@/lib/auth/session";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json(err("auth_required", "Sign in to continue"), { status: 401 });

  const supabase = createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*, simulations(*)")
    .eq("id", params.id)
    .maybeSingle();

  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  if (!data) return NextResponse.json(err("not_found", "Project not found"), { status: 404 });
  return NextResponse.json(ok(data));
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json(err("auth_required", "Sign in to continue"), { status: 401 });

  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json(err("validation_error", "Invalid JSON"), { status: 400 });
  }
  const parsed = projectPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(err("validation_error", "Invalid payload", parsed.error.flatten()), { status: 400 });
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from("projects")
    .update(parsed.data)
    .eq("id", params.id)
    .select("*")
    .maybeSingle();

  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  if (!data) return NextResponse.json(err("not_found", "Project not found"), { status: 404 });
  return NextResponse.json(ok(data));
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json(err("auth_required", "Sign in to continue"), { status: 401 });

  const supabase = createClient();
  // Soft delete by archiving.
  const { error } = await supabase
    .from("projects")
    .update({ status: "archived" })
    .eq("id", params.id);

  if (error) return NextResponse.json(err("internal_error", error.message), { status: 500 });
  return NextResponse.json(ok({ archived: true }));
}
