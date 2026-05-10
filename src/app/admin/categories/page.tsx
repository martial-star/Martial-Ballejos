import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { createClient } from "@/lib/supabase/server";

export default async function AdminCategoriesPage() {
  const supabase = createClient();
  const { data } = await supabase.from("product_categories").select("*").order("name");
  return (
    <div>
      <PageHeader title="Product categories" />
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-elevated/40 text-left text-xs uppercase tracking-wide text-muted">
                <th className="px-4 py-3 font-medium">Slug</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">HS code</th>
                <th className="px-4 py-3 font-medium">Default weight (g)</th>
              </tr>
            </thead>
            <tbody>
              {(data ?? []).map((c: any) => (
                <tr key={c.id} className="border-b last:border-0 border-border">
                  <td className="px-4 py-3 font-mono text-xs">{c.slug}</td>
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 tabular-nums">{c.hs_code}</td>
                  <td className="px-4 py-3 tabular-nums">{c.default_weight_g}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
