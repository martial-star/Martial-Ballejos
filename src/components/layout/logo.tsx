import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-display font-semibold tracking-tight">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-accent-fg shadow-glow">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path d="M4 18l5-12 3 7 3-5 5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-[15px]">Atlas</span>
    </Link>
  );
}
