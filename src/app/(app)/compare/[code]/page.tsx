import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { COUNTRIES } from "@/lib/data/countries";
import type { CountryCode } from "@/lib/types";
import { formatPct } from "@/lib/utils";

export default function CountryDetail({ params }: { params: { code: string } }) {
  const code = params.code.toUpperCase() as CountryCode;
  const country = COUNTRIES[code];
  if (!country) notFound();

  const fields: { label: string; value: string }[] = [
    { label: "Region", value: country.region },
    { label: "Avg MOQ", value: `${country.avg_moq}` },
    { label: "Production lead time", value: `${country.avg_production_lead_days} days` },
    { label: "Shipping lead — EU", value: `${country.avg_shipping_lead_days_eu} days` },
    { label: "Shipping lead — US", value: `${country.avg_shipping_lead_days_us} days` },
    { label: "Customs rate — EU", value: formatPct(country.customs_rate_eu) },
    { label: "Customs rate — US", value: formatPct(country.customs_rate_us) },
    { label: "VAT — EU import", value: formatPct(country.vat_rate_eu) },
    { label: "Pricing index (China = 1.00)", value: `${country.pricing_index.toFixed(2)}×` },
  ];

  return (
    <div>
      <PageHeader
        title={country.name}
        description={country.notes}
        actions={
          <Link href="/compare" className="text-sm text-muted hover:text-text">
            ← All countries
          </Link>
        }
      />
      <Card>
        <CardContent className="p-0">
          <dl className="divide-y divide-border">
            {fields.map((f) => (
              <div key={f.label} className="grid grid-cols-2 px-5 py-3 text-sm">
                <dt className="text-muted">{f.label}</dt>
                <dd className="text-text font-medium tabular-nums">{f.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
