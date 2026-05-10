import Link from "next/link";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { requireAdmin } from "@/lib/auth/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await requireAdmin();
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar isAdmin />
      <div className="flex flex-1 flex-col min-w-0">
        <Topbar email={profile.email} />
        <main className="flex-1 px-4 md:px-8 py-6 md:py-8 max-w-[1400px] w-full mx-auto">
          <div className="mb-6 flex items-center gap-4 text-sm">
            <span className="text-xs uppercase tracking-wide text-subtle">Admin</span>
            <nav className="flex items-center gap-3 text-muted">
              <Link href="/admin" className="hover:text-text">Countries</Link>
              <Link href="/admin/categories" className="hover:text-text">Categories</Link>
              <Link href="/admin/users" className="hover:text-text">Users</Link>
              <Link href="/admin/audit" className="hover:text-text">Audit</Link>
            </nav>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
