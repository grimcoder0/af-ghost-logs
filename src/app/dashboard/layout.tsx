import AuthGuard from "@/components/AuthGuard";
import Link from "next/link";
import {
  LayoutDashboard,
  ShoppingBag,
  Heart,
  Receipt,
  Settings,
  LogOut,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigation = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    {
      name: "Purchased Accounts",
      href: "/dashboard/purchased",
      icon: ShoppingBag,
    },
    { name: "Favorites", href: "/dashboard/favorites", icon: Heart },
    { name: "Order History", href: "/dashboard/orders", icon: Receipt },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <AuthGuard>
      <div className="flex h-screen bg-slate-50 w-full">
        {/* Sidebar */}
        <aside className="w-64 border-r border-slate-200 bg-white hidden md:flex flex-col">
          <div className="flex h-16 items-center px-6 border-b border-slate-200">
            <span className="text-lg font-bold text-slate-900">
              User Dashboard
            </span>
          </div>
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-slate-200">
            <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
