import { NextResponse } from "next/server";
import { runSimulation } from "@/lib/calc/simulate";
import { simulationInputSchema } from "@/lib/validators";
import { err, ok } from "@/lib/utils";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(err("validation_error", "Invalid JSON"), { status: 400 });
  }
  const parsed = simulationInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      err("validation_error", "Invalid inputs", parsed.error.flatten()),
      { status: 400 }
    );
  }
  const out = runSimulation(parsed.data as any);
  return NextResponse.json(ok(out));
}
