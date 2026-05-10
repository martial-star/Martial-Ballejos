import { NextResponse } from "next/server";
import { runSimulation } from "@/lib/calc/simulate";
import { simulationInputSchema } from "@/lib/validators";
import { heuristicRecommendation } from "@/lib/ai/recommend";
import { err, ok } from "@/lib/utils";

// Accepts either a fresh inputs payload or an existing simulation_id (post-MVP).
// MVP: just accept inputs and return a recommendation.
export async function POST(req: Request) {
  let body: any;
  try { body = await req.json(); } catch {
    return NextResponse.json(err("validation_error", "Invalid JSON"), { status: 400 });
  }
  const parsed = simulationInputSchema.safeParse(body?.inputs);
  if (!parsed.success) {
    return NextResponse.json(err("validation_error", "Invalid inputs", parsed.error.flatten()), { status: 400 });
  }
  const sim = runSimulation(parsed.data as any);
  const recommendation = heuristicRecommendation(sim);
  return NextResponse.json(ok(recommendation));
}
