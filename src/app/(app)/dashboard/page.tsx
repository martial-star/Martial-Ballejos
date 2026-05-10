import Link from "next/link";
import { ArrowRight, Sparkles, FolderOpen, Globe2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/auth/session";
import { formatPct, formatRelative } from "@/lib/utils";
import type { Project, Simulation } from "@/lib/types";

type ProjectWithLatest = Project & { simulations: Simulation[] };

export default async function DashboardPage() {
  const profile = await getProfile();
  const supabase = createClient();

  const { data: projects } = await supabase
    .from("projects")
    .select("*, simulations(*)")
    .order("updated_at", { ascending: false })
    .limit(6);

  const list = (projects ?? []) as ProjectWithLatest[];

  const savedCount = list.length;
  const allSims = list.flatMap((p) => p.simulations || []);
  const allMargins = allSims
    .flatMap((s) => (s.results || []).map((r) => r.dtc_margin_pct))
    .filter((n) => Number.isFinite(n));
  const avgMargin = allMargins.length
    ? allMargins.reduce((a, b) => a + b, 0) / allMargins.length
    : 0;
  const bestCountry =
    mostCommon(list.map((p) => p.simulations?.[0]?.recommended_country).filter(Boolean) as string[]) ??
    "—";
  const avgLead = (() => {
    const all = allSims
      .flatMap((s) => (s.results || []).map((r) => r.total_lead_days))
      .filter((n) => Number.isFinite(n));
    if (!all.length) return 0;
    return Math.round(all.reduce((a, b) => a + b, 0) / all.length);
  })();

  return (
    <div>
      <PageHeader
        title={`Hi${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""} — let's source.`}
        description="Run a comparison, save it, and decide where to make it."
        actions={
          <Link href="/simulator">
            <Button>
              <Sparkles className="h-4 w-4" /> New simulation
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI icon={<FolderOpen className="h-4 w-4" />} label="Saved projects" value={savedCount.toString()} />
        <KPI icon={<Sparkles className="h-4 w-4" />} label="Avg DTC margin" value={formatPct(avgMargin)} />
        <KPI icon={<Globe2 className="h-4 w-4" />} label="Top country" value={bestCountry} />
        <KPI icon={<Clock className="h-4 w-4" />} label="Avg lead time" value={avgLead ? `${avgLead}d` : "—"} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-8">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Recent projects</CardTitle>
              <CardDescription>Your latest comparisons.</CardDescription>
            </div>
            <Link href="/projects" className="text-sm text-muted hover:text-text">
              View all →
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            {list.length === 0 ? (
              <EmptyState
                title="No projects yet"
                description="Run your first simulation to see it here."
                action={
                  <Link href="/simulator">
                    <Button>
                      Start <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                }
              />
            ) : (
              <ul className="divide-y divide-border">
                {list.map((p) => {
                  const latest = p.simulations?.[0];
                  const top = latest?.results?.[0];
                  return (
                    <li key={p.id}>
                      <Link
                        href={`/projects/${p.id}`}
                        className="flex items-center justify-between py-3 px-1 hover:bg-elevated/50 rounded-lg"
                      >
                        <div>
                          <div className="font-medium">{p.name}</div>
                          <div className="text-xs text-muted">
                            updated {formatRelative(p.updated_at)}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {top ? (
                            <Badge variant="accent">
                              {top.country_code} · {formatPct(top.dtc_margin_pct)}
                            </Badge>
                          ) : null}
                          <Badge>{p.status}</Badge>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick start</CardTitle>
            <CardDescription>Try a sample simulation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { slug: "hoodie", label: "Hoodie · 500 units · ship to FR" },
              { slug: "t-shirt", label: "T-shirt · 1000 units · ship to US" },
              { slug: "jeans", label: "Jeans · 300 units · ship to DE" },
            ].map((t) => (
              <Link
                key={t.slug}
                href={`/simulator?template=${t.slug}`}
                className="block rounded-lg border border-border bg-elevated/30 p-3 text-sm hover:bg-elevated"
              >
                {t.label}
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function KPI({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-xs text-muted">
          {icon}
          {label}
        </div>
        <div className="mt-2 text-2xl font-semibold tracking-tight">{value}</div>
      </CardContent>
    </Card>
  );
}

function mostCommon(arr: string[]): string | null {
  if (!arr.length) return null;
  const counts = new Map<string, number>();
  for (const v of arr) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}
