import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty";
import { PageHeader } from "@/components/layout/page-header";
import { createClient } from "@/lib/supabase/server";
import type { Project, Simulation } from "@/lib/types";
import { formatPct, formatRelative, formatUsd } from "@/lib/utils";

type ProjectWithLatest = Project & { simulations: Simulation[] };

export default async function ProjectsPage() {
  const supabase = createClient();
  const { data } = await supabase
    .from("projects")
    .select("*, simulations(*)")
    .order("updated_at", { ascending: false });

  const list = (data ?? []) as ProjectWithLatest[];

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Saved comparisons. Duplicate, archive, or open one to keep iterating."
        actions={
          <Link href="/simulator">
            <Button>
              <Sparkles className="h-4 w-4" /> New simulation
            </Button>
          </Link>
        }
      />
      {list.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Save your first simulation as a project."
          action={
            <Link href="/simulator">
              <Button>Run a simulation</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((p) => {
            const latest = p.simulations?.[0];
            const top = latest?.results?.[0];
            return (
              <Link key={p.id} href={`/projects/${p.id}`}>
                <Card className="hover:border-accent/40 transition cursor-pointer h-full">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-medium">{p.name}</div>
                      <Badge>{p.status}</Badge>
                    </div>
                    {top ? (
                      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                        <Stat label="Top" value={`${top.country_code}`} />
                        <Stat label="Landed" value={formatUsd(top.landed_unit_usd)} />
                        <Stat label="DTC" value={formatPct(top.dtc_margin_pct)} />
                      </div>
                    ) : null}
                    <div className="mt-3 text-xs text-subtle">
                      updated {formatRelative(p.updated_at)}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-muted">{label}</div>
      <div className="text-sm font-medium mt-0.5">{value}</div>
    </div>
  );
}
