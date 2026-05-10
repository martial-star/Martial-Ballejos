import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { COUNTRY_LIST } from "@/lib/data/countries";
import { formatPct } from "@/lib/utils";

export default function ComparePage() {
  return (
    <div>
      <PageHeader
        title="Country comparison"
        description="Reference data for our 6 launch countries. Click a country for details."
      />
      <Card>
        <CardContent className="p-0">
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-elevated/40 text-left text-xs uppercase tracking-wide text-muted">
                  <th className="px-4 py-3 font-medium">Country</th>
                  <th className="px-4 py-3 font-medium">Region</th>
                  <th className="px-4 py-3 font-medium">Avg MOQ</th>
                  <th className="px-4 py-3 font-medium">Production lead</th>
                  <th className="px-4 py-3 font-medium">Ship to EU</th>
                  <th className="px-4 py-3 font-medium">Ship to US</th>
                  <th className="px-4 py-3 font-medium">Duty EU</th>
                  <th className="px-4 py-3 font-medium">Duty US</th>
                  <th className="px-4 py-3 font-medium">Pricing index</th>
                </tr>
              </thead>
              <tbody>
                {COUNTRY_LIST.map((c) => (
                  <tr
                    key={c.code}
                    className="border-b last:border-0 border-border hover:bg-elevated/40"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/compare/${c.code}`}
                        className="font-medium hover:text-accent"
                      >
                        {c.name}
                      </Link>
                      <span className="ml-2 font-mono text-xs text-subtle">{c.code}</span>
                    </td>
                    <td className="px-4 py-3 text-muted">{c.region}</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_moq}</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_production_lead_days}d</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_shipping_lead_days_eu}d</td>
                    <td className="px-4 py-3 tabular-nums">{c.avg_shipping_lead_days_us}d</td>
                    <td className="px-4 py-3 tabular-nums">{formatPct(c.customs_rate_eu)}</td>
                    <td className="px-4 py-3 tabular-nums">{formatPct(c.customs_rate_us)}</td>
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
