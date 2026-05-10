import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingFooter, MarketingNav } from "@/components/landing/marketing-nav";

const PLANS = [
  {
    name: "Free",
    price: "€0",
    period: "forever",
    blurb: "For your first 5 simulations.",
    cta: "Start free",
    highlight: false,
    features: ["5 simulations / month", "3 saved projects", "1 seat", "6 launch countries"],
  },
  {
    name: "Starter",
    price: "€29",
    period: "/ month",
    blurb: "For founders shipping their first season.",
    cta: "Start 14-day trial",
    highlight: true,
    features: [
      "50 simulations / month",
      "25 saved projects",
      "2 seats",
      "AI sourcing copilot",
      "Email support",
    ],
  },
  {
    name: "Pro",
    price: "€79",
    period: "/ month",
    blurb: "For brands with active sourcing pipelines.",
    cta: "Choose Pro",
    highlight: false,
    features: [
      "Unlimited simulations",
      "Unlimited projects",
      "5 seats",
      "AI copilot + CSV / PDF export",
      "API access",
    ],
  },
  {
    name: "Agency",
    price: "€249",
    period: "/ month + €15 per seat",
    blurb: "For sourcing agencies and consultants.",
    cta: "Talk to us",
    highlight: false,
    features: [
      "Everything in Pro",
      "10+ seats",
      "White-label PDF export",
      "Custom country dataset",
      "Priority support",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <MarketingNav />
      <section className="container py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
          Pricing that scales with your sourcing.
        </h1>
        <p className="mt-3 text-muted max-w-xl mx-auto">
          Start free. Upgrade when you outgrow it. Annual billing saves you 2 months.
        </p>
      </section>

      <section className="container pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border bg-surface p-6 flex flex-col ${
                p.highlight
                  ? "border-accent/50 shadow-glow"
                  : "border-border"
              }`}
            >
              {p.highlight ? (
                <div className="absolute -top-3 left-6 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs px-2 py-0.5">
                  Most popular
                </div>
              ) : null}
              <div className="text-sm font-medium">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">{p.price}</span>
                <span className="text-muted text-sm">{p.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{p.blurb}</p>
              <ul className="mt-4 space-y-2 text-sm flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link href={p.name === "Agency" ? "mailto:hello@atlas.so" : "/signup"}>
                  <Button variant={p.highlight ? "primary" : "secondary"} className="w-full">
                    {p.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-24">
        <div className="rounded-2xl border border-border bg-surface p-8 md:p-12">
          <h2 className="text-2xl font-semibold">Frequently asked</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-6 text-sm">
            <div>
              <div className="font-medium">Are the country numbers accurate?</div>
              <p className="text-muted mt-1">
                Our dataset is directional, sourced from agencies, factories and public trade
                statistics, and refreshed monthly. We label every figure with its update date.
              </p>
            </div>
            <div>
              <div className="font-medium">Can I add my own pricing?</div>
              <p className="text-muted mt-1">
                On Agency, yes — upload your own factory rates and Atlas scores against them.
              </p>
            </div>
            <div>
              <div className="font-medium">Do you handle supplier discovery?</div>
              <p className="text-muted mt-1">
                Not in the MVP. Atlas decides the country first; supplier intros come next quarter.
              </p>
            </div>
            <div>
              <div className="font-medium">Can I cancel anytime?</div>
              <p className="text-muted mt-1">
                Yes. Cancel from the dashboard, no calls, no forms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
