import AuthGuard from "@/components/AuthGuard";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Settings,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Navigation matching the CMS requirements in your manual
  const navigation = [
    { name: "Analytics", href: "/admin", icon: LayoutDashboard },
    { name: "Manage Listings", href: "/admin/listings", icon: Package },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Orders & Revenue", href: "/admin/orders", icon: FileText },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <AuthGuard requireAdmin={true}>
      <div className="flex h-screen bg-slate-900 w-full text-white">
        {/* Dark Theme Sidebar for Admin (to distinguish from User Dashboard) */}
        <aside className="w-64 border-r border-slate-800 bg-slate-950 hidden md:flex flex-col">
          <div className="flex h-16 items-center px-6 border-b border-slate-800 bg-slate-900">
            <span className="text-lg font-bold text-white tracking-wide">
              ADMIN PRO CMS
            </span>
          </div>
          <nav className="flex-1 space-y-2 px-3 py-6 overflow-y-auto">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50 text-slate-900">
          {/* Top Header */}
          <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-end px-8">
            <span className="text-sm font-medium text-slate-500 mr-4">
              Logged in as Super Admin
            </span>
          </header>
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
