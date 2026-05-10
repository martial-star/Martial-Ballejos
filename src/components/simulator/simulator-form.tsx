"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, getCategory } from "@/lib/data/categories";
import { COUNTRY_CODES, COUNTRY_LIST } from "@/lib/data/countries";
import { runSimulation } from "@/lib/calc/simulate";
import type { CountryCode, SimulationInputs, SimulationOutput } from "@/lib/types";
import { ResultsTable } from "./results-table";
import { formatPct, formatUsd } from "@/lib/utils";
import { Sparkles } from "lucide-react";

const DESTINATIONS = [
  { code: "FR", label: "France" },
  { code: "DE", label: "Germany" },
  { code: "IT", label: "Italy" },
  { code: "ES", label: "Spain" },
  { code: "NL", label: "Netherlands" },
  { code: "GB", label: "United Kingdom" },
  { code: "US", label: "United States" },
];

export function SimulatorForm({
  initialTemplate,
}: {
  initialTemplate?: string;
}) {
  const router = useRouter();
  const seed = getCategory(initialTemplate ?? "hoodie");

  const [categorySlug, setCategorySlug] = useState(seed.slug);
  const [weight, setWeight] = useState(seed.default_weight_g);
  const [fob, setFob] = useState(seed.reference_fob_usd);
  const [qty, setQty] = useState(500);
  const [destination, setDestination] = useState("FR");
  const [markup, setMarkup] = useState(3.5);
  const [countries, setCountries] = useState<CountryCode[]>(COUNTRY_CODES as CountryCode[]);
  const [saving, setSaving] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiPicks, setAiPicks] = useState<{ country_code: string; reason: string }[] | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const inputs: SimulationInputs = useMemo(
    () => ({
      category_slug: categorySlug,
      weight_g: weight,
      fob_target_usd: fob,
      quantity: qty,
      destination,
      retail_markup: markup,
      country_codes: countries,
    }),
    [categorySlug, weight, fob, qty, destination, markup, countries]
  );

  const sim: SimulationOutput = useMemo(() => runSimulation(inputs), [inputs]);

  // When the user switches category, refresh weight + fob defaults.
  useEffect(() => {
    const c = getCategory(categorySlug);
    setWeight(c.default_weight_g);
    setFob(c.reference_fob_usd);
  }, [categorySlug]);

  function toggleCountry(code: CountryCode) {
    setCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  }

  async function getAiRecommendation() {
    setAiLoading(true);
    setAiError(null);
    try {
      const r = await fetch("/api/ai-recommend", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error?.message ?? "Failed");
      setAiSummary(j.data.summary);
      setAiPicks(j.data.picks);
    } catch (e) {
      setAiError((e as Error).message);
    } finally {
      setAiLoading(false);
    }
  }

  async function saveAsProject() {
    const name = window.prompt("Name this project:", `${getCategory(categorySlug).name} ${new Date().toLocaleDateString()}`);
    if (!name) return;
    setSaving(true);
    try {
      const r = await fetch("/api/projects", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, simulation: inputs }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error?.message ?? "Save failed");
      router.push(`/projects/${j.data.id}`);
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const top = sim.results[0];

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4">
        <Card>
          <CardContent className="p-5 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="cat">Category</Label>
              <Select id="cat" value={categorySlug} onChange={(e) => setCategorySlug(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="weight">Weight (g)</Label>
                <Input id="weight" type="number" min={50} max={5000} step={10}
                  value={weight} onChange={(e) => setWeight(Number(e.target.value || 0))} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fob">FOB target ($)</Label>
                <Input id="fob" type="number" min={1} step={0.5}
                  value={fob} onChange={(e) => setFob(Number(e.target.value || 0))} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="qty">Quantity</Label>
                <Input id="qty" type="number" min={1} step={50}
                  value={qty} onChange={(e) => setQty(Number(e.target.value || 0))} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="markup">Retail markup</Label>
                <Input id="markup" type="number" min={1} max={10} step={0.1}
                  value={markup} onChange={(e) => setMarkup(Number(e.target.value || 0))} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dest">Destination</Label>
              <Select id="dest" value={destination} onChange={(e) => setDestination(e.target.value)}>
                {DESTINATIONS.map((d) => (
                  <option key={d.code} value={d.code}>{d.label}</option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Countries to compare</Label>
              <div className="flex flex-wrap gap-1.5">
                {COUNTRY_LIST.map((c) => {
                  const on = countries.includes(c.code);
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => toggleCountry(c.code)}
                      className={`px-2.5 py-1 rounded-full border text-xs transition ${
                        on
                          ? "bg-accent text-accent-fg border-accent"
                          : "bg-surface text-muted border-border hover:text-text"
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <Button onClick={saveAsProject} disabled={saving} className="w-full">
                {saving ? "Saving..." : "Save as project"}
              </Button>
              <Button variant="secondary" onClick={getAiRecommendation} disabled={aiLoading} className="w-full">
                <Sparkles className="h-4 w-4" />
                {aiLoading ? "Thinking..." : "Get AI recommendation"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-8 space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <KpiTile label="Top country" value={top?.country_name ?? "—"} sub={top ? `score ${Math.round(top.score * 100)}` : ""} />
          <KpiTile label="Best landed" value={top ? formatUsd(top.landed_unit_usd) : "—"} sub={top ? `${top.country_code}` : ""} />
          <KpiTile label="DTC margin" value={top ? formatPct(top.dtc_margin_pct) : "—"} sub={`@ ${markup}× retail`} />
          <KpiTile label="Lead time" value={top ? `${top.total_lead_days}d` : "—"} sub="prod + ship" />
        </div>

        {aiPicks ? (
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">AI sourcing copilot</span>
                {aiError ? <Badge variant="danger">{aiError}</Badge> : null}
              </div>
              {aiSummary ? <p className="mt-2 text-sm text-muted">{aiSummary}</p> : null}
              <ul className="mt-3 space-y-2 text-sm">
                {aiPicks.map((p) => (
                  <li key={p.country_code} className="flex items-start gap-2">
                    <Badge variant="accent">{p.country_code}</Badge>
                    <span className="text-muted">{p.reason}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ) : null}

        <ResultsTable results={sim.results} recommended={sim.recommended_country} />

        <p className="text-xs text-subtle">
          Numbers are directional, refreshed monthly. Retail = landed × markup. Wholesale assumes
          retail / 2.2. Customs and VAT depend on the destination region.
        </p>
      </div>
    </div>
  );
}

function KpiTile({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-1.5 text-xl font-semibold tracking-tight">{value}</div>
      {sub ? <div className="text-xs text-subtle mt-0.5">{sub}</div> : null}
    </div>
  );
}
