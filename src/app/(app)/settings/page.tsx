import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { getProfile } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const profile = await getProfile();
  const supabase = createClient();
  const { data: org } = await supabase
    .from("organizations")
    .select("*")
    .eq("id", profile?.org_id ?? "")
    .maybeSingle();

  return (
    <div>
      <PageHeader title="Settings" description="Workspace and account." />

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent>
            <Row label="Name" value={profile?.full_name ?? "—"} />
            <Row label="Email" value={profile?.email ?? "—"} />
            <Row label="Role" value={profile?.role ?? "—"} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Workspace</CardTitle>
          </CardHeader>
          <CardContent>
            <Row label="Name" value={org?.name ?? "—"} />
            <Row label="Slug" value={org?.slug ?? "—"} />
            <Row
              label="Plan"
              value={
                <Badge variant={org?.plan === "free" ? "default" : "accent"}>
                  {org?.plan ?? "free"}
                </Badge>
              }
            />
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-subtle mt-6">
        Plan changes, team invites, and billing land in the next sprint. Contact
        hello@atlas.so meanwhile.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2 border-b last:border-0 border-border text-sm">
      <span className="text-muted">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
