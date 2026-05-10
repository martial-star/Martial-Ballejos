import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { ResultsTable } from "@/components/simulator/results-table";
import { createClient } from "@/lib/supabase/server";
import type { Project, Simulation } from "@/lib/types";
import { formatPct, formatRelative, formatUsd } from "@/lib/utils";

type ProjectWithSims = Project & { simulations: Simulation[] };

export default async function ProjectDetail({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data } = await supabase
    .from("projects")
    .select("*, simulations(*)")
    .eq("id", params.id)
    .maybeSingle();

  const project = data as ProjectWithSims | null;
  if (!project) notFound();

  const sims = (project.simulations ?? []).sort(
    (a, b) => +new Date(b.created_at) - +new Date(a.created_at)
  );
  const latest = sims[0];
  const top = latest?.results?.[0];

  return (
    <div>
      <PageHeader
        title={project.name}
        description={
          <>
            <Badge>{project.status}</Badge>{" "}
            <span className="ml-2 text-muted">updated {formatRelative(project.updated_at)}</span>
          </>
        }
        actions={
          <div className="flex items-center gap-2">
            <Link
              href={`/simulator?from=${project.id}`}
              aria-label="Duplicate"
            >
              <Button variant="secondary">Duplicate</Button>
            </Link>
            <Link href="/simulator">
              <Button>
                <Sparkles className="h-4 w-4" /> New simulation
              </Button>
            </Link>
          </div>
        }
      />

      {latest && top ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Tile label="Top country" value={`${top.country_name} (${top.country_code})`} />
          <Tile label="Landed" value={formatUsd(top.landed_unit_usd)} />
          <Tile label="DTC margin" value={formatPct(top.dtc_margin_pct)} />
          <Tile label="Lead time" value={`${top.total_lead_days}d`} />
        </div>
      ) : null}

      {latest ? (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Latest simulation</CardTitle>
          </CardHeader>
          <CardContent>
            <ResultsTable
              results={latest.results}
              recommended={latest.recommended_country}
            />
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6 text-sm text-muted">
            No simulations yet for this project.
          </CardContent>
        </Card>
      )}

      {sims.length > 1 ? (
        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {sims.slice(1).map((s) => (
                <li key={s.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <div className="font-medium">
                      {s.inputs.category_slug} · {s.inputs.quantity} units · {s.inputs.destination}
                    </div>
                    <div className="text-xs text-subtle">
                      {formatRelative(s.created_at)}
                    </div>
                  </div>
                  {s.recommended_country ? (
                    <Badge variant="accent">{s.recommended_country}</Badge>
                  ) : null}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-1.5 text-xl font-semibold tracking-tight">{value}</div>
    </div>
  );
}
