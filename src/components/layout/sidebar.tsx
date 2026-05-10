"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  GitCompare,
  FolderOpen,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const NAV = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/simulator", label: "New simulation", icon: Sparkles },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/compare", label: "Compare countries", icon: GitCompare },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ isAdmin }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex h-14 items-center px-5 border-b border-border">
        <Logo href="/dashboard" />
      </div>
      <nav className="flex-1 p-3 space-y-0.5">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition",
                active
                  ? "bg-elevated text-text"
                  : "text-muted hover:text-text hover:bg-elevated/60"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
        {isAdmin ? (
          <Link
            href="/admin"
            className={cn(
              "mt-3 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition",
              pathname.startsWith("/admin")
                ? "bg-elevated text-text"
                : "text-muted hover:text-text hover:bg-elevated/60"
            )}
          >
            <ShieldCheck className="h-4 w-4" />
            Admin
          </Link>
        ) : null}
      </nav>
      <div className="p-3 text-xs text-subtle border-t border-border">
        <div className="rounded-lg border border-border bg-elevated/40 p-3">
          <div className="text-text font-medium">Free plan</div>
          <div className="mt-1">5 simulations / mo · 3 saved projects</div>
          <Link href="/pricing" className="mt-2 inline-block text-accent hover:underline">
            Upgrade →
          </Link>
        </div>
      </div>
    </aside>
  );
}
