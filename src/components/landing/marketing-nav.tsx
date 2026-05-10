import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-bg/70 backdrop-blur">
      <div className="container flex h-14 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted">
          <Link href="/#product" className="hover:text-text">Product</Link>
          <Link href="/pricing" className="hover:text-text">Pricing</Link>
          <Link href="/compare" className="hover:text-text">Countries</Link>
          <Link href="/#docs" className="hover:text-text">Docs</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="text-sm text-muted hover:text-text">Log in</Link>
          <Link href="/signup">
            <Button size="sm">Start free</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="container py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-muted">
        <div className="flex items-center gap-3">
          <Logo />
          <span>· made for fashion brands.</span>
        </div>
        <div className="flex items-center gap-5">
          <Link href="/pricing" className="hover:text-text">Pricing</Link>
          <Link href="/login" className="hover:text-text">Log in</Link>
          <a href="mailto:hello@atlas.so" className="hover:text-text">Contact</a>
        </div>
      </div>
    </footer>
  );
}
