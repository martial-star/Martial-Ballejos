import Link from "next/link";
import { Logo } from "@/components/layout/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="container relative flex items-center justify-between py-5">
        <Logo />
        <Link href="/" className="text-sm text-muted hover:text-text">
          ← Back to site
        </Link>
      </div>
      <div className="container relative flex justify-center pt-8 pb-20">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
