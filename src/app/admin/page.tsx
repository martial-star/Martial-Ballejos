import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { createClient } from "@/lib/supabase/server";
import { formatPct } from "@/lib/utils";
import type { Country } from "@/lib/types";

export default async function AdminCountriesPage() {
  const supabase = createClient();
  const { data } = await supabase
    .from("countries")
    .select("*")
    .order("name", { ascending: true });

  const list = (data ?? []) as Country[];

  return (
    <div>
      <PageHeader
        title="Countries"
        description="Master country dataset. CRUD UI lands next sprint — for now this is the source of truth."
      />
      <Card>
        <CardHeader>
          <CardTitle>{list.length} countries</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-elevated/40 text-left text-xs uppercase tracking-wide text-muted">
                  <th className="px-4 py-3 font-medium">Code</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Region</th>
                  <th className="px-4 py-3 font-medium">MOQ</th>
                  <th className="px-4 py-3 font-medium">Prod days</th>
                  <th className="px-4 py-3 font-medium">Ship EU</th>
                  <th className="px-4 py-3 font-medium">Ship US</th>
                  <th className="px-4 py-3 font-medium">Duty EU</th>
                  <th className="px-4 py-3 font-medium">Duty US</th>
                  <th className="px-4 py-3 font-medium">VAT EU</th>
                  <th className="px-4 py-3 font-medium">Index</th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.code} className="border-b last:border-0 border-border">
                    <td className="px-4 py-3 font-mono text-xs">{c.code}</td>
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3 text-muted">{c.region}</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_moq}</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_production_lead_days}</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_shipping_lead_days_eu}</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_shipping_lead_days_us}</td>
                    <td className="px-4 py-3 tabular-nums">{formatPct(c.customs_rate_eu)}</td>
                    <td className="px-4 py-3 tabular-nums">{formatPct(c.customs_rate_us)}</td>
                    <td className="px-4 py-3 tabular-nums">{formatPct(c.vat_rate_eu)}</td>
                    <td className="px-4 py-3 tabular-nums">{c.pricing_index.toFixed(2)}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
