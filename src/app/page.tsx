import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Globe2,
  LineChart,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarketingFooter, MarketingNav } from "@/components/landing/marketing-nav";
import { HeroDemo } from "@/components/landing/hero-demo";

const FEATURES = [
  {
    icon: Calculator,
    title: "Landed cost in one click",
    body: "FOB, freight, duty and VAT, rolled up per country. No more 12-tab spreadsheets.",
  },
  {
    icon: Wallet,
    title: "Margin-aware",
    body: "Set your retail markup and see DTC and wholesale margins side-by-side, every time.",
  },
  {
    icon: LineChart,
    title: "Lead-time honest",
    body: "Production days plus realistic shipping days for your destination — not a marketing number.",
  },
  {
    icon: Globe2,
    title: "MOQ feasibility",
    body: "Flag countries whose typical MOQ is above your run, before you waste anyone's time.",
  },
  {
    icon: Sparkles,
    title: "AI sourcing copilot",
    body: "Get a grounded recommendation with reasoning — based on your inputs, not vibes.",
  },
  {
    icon: ShieldCheck,
    title: "Save and share",
    body: "Saved projects, version history, share-by-link with your co-founder or buyer.",
  },
];

const PERSONAS = [
  "Streetwear founders running drops",
  "Independent brands scaling past their first factory",
  "Sourcing agencies presenting options to clients",
  "Consultants validating a roadmap",
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <MarketingNav />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="container relative pt-16 md:pt-24 pb-12 md:pb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs text-muted backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Now comparing 6 launch countries
            </div>
            <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight text-balance">
              Decide where to make it.{" "}
              <span className="text-muted">Before you talk to a single supplier.</span>
            </h1>
            <p className="mt-5 text-lg text-muted text-balance max-w-2xl">
              Atlas compares manufacturing cost, lead time and landed margin across China,
              Portugal, Morocco, Turkey, India and Tunisia — in 30 seconds.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/signup">
                <Button size="lg">
                  Start free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/simulator">
                <Button variant="secondary" size="lg">See a sample comparison</Button>
              </Link>
            </div>
          </div>

          <div className="mt-12 md:mt-16">
            <HeroDemo />
          </div>
        </div>
      </section>

      <section id="product" className="container py-16 md:py-24">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            The fastest sourcing decision you'll make this season.
          </h2>
          <p className="mt-3 text-muted">
            Three steps. No more spreadsheets, no more guessing.
          </p>
        </div>
        <ol className="grid md:grid-cols-3 gap-4">
          {[
            { n: 1, t: "Describe your product", d: "Category, weight, target FOB, quantity, where you sell." },
            { n: 2, t: "Compare 6 countries", d: "Landed cost, duty, VAT, lead time, MOQ, margin — ranked." },
            { n: 3, t: "Save and share", d: "Send a link to your co-founder. Move forward with one country." },
          ].map((s) => (
            <li key={s.n} className="rounded-2xl border border-border bg-surface p-6">
              <div className="text-xs font-mono text-subtle">0{s.n}</div>
              <div className="mt-2 text-lg font-medium">{s.t}</div>
              <p className="mt-1 text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container py-12">
        <div className="grid md:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-surface p-6">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-elevated text-accent">
                <Icon className="h-4 w-4" />
              </div>
              <div className="mt-4 font-medium">{title}</div>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <div className="rounded-2xl border border-border bg-surface p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">Built for the people doing the sourcing.</h3>
              <p className="mt-3 text-muted">
                Whether you're shipping your first 200 units or your fifteenth season, Atlas gives
                you a defensible answer to "where should we make this?".
              </p>
            </div>
            <ul className="space-y-2">
              {PERSONAS.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container py-16 text-center">
        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">Try one comparison. It's free.</h3>
        <p className="mt-3 text-muted">No card. 5 simulations a month on the Free plan, forever.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/signup">
            <Button size="lg">Start free <ArrowRight className="h-4 w-4" /></Button>
          </Link>
          <Link href="/pricing">
            <Button variant="secondary" size="lg">See pricing</Button>
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
