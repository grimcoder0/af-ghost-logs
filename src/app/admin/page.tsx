"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  Users,
  ShoppingBag,
  Tags,
  TrendingUp,
  Package,
  Loader2,
  Plus,
  Eye,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalListings: 0,
    activeListings: 0,
    totalUsers: 0,
    totalCategories: 0,
  });
  const [recentListings, setRecentListings] = useState<any[]>([]);

  useEffect(() => {
    async function fetchStats() {
      // 1. Get Listings stats
      const { data: listings } = await supabase
        .from("listings")
        .select("status, title, price, created_at")
        .order("created_at", { ascending: false });

      // 2. Get Users count
      const { count: usersCount } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      // 3. Get Categories count
      const { count: categoriesCount } = await supabase
        .from("categories")
        .select("*", { count: "exact", head: true });

      if (listings) {
        setStats({
          totalListings: listings.length,
          activeListings: listings.filter((l) => l.status === "published")
            .length,
          totalUsers: usersCount || 0,
          totalCategories: categoriesCount || 0,
        });
        // Grab the 5 most recently added items
        setRecentListings(listings.slice(0, 5));
      }
      setIsLoading(false);
    }

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Welcome back. Here's what's happening in your store today.
        </p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 flex items-start gap-4">
          <div className="rounded-full bg-blue-50 p-3">
            <ShoppingBag className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Listings</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.totalListings}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 flex items-start gap-4">
          <div className="rounded-full bg-green-50 p-3">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Active (Published)
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.activeListings}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 flex items-start gap-4">
          <div className="rounded-full bg-purple-50 p-3">
            <Users className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">
              Registered Users
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.totalUsers}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 flex items-start gap-4">
          <div className="rounded-full bg-orange-50 p-3">
            <Tags className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Categories</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {stats.totalCategories}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inventory Additions */}
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden">
          <div className="border-b border-slate-100 px-6 py-5 flex justify-between items-center">
            <h3 className="text-base font-semibold leading-6 text-slate-900">
              Recently Added Listings
            </h3>
            <Link
              href="/admin/listings"
              className="text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentListings.length === 0 ? (
              <p className="p-6 text-sm text-slate-500 text-center">
                No listings found.
              </p>
            ) : (
              recentListings.map((listing, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Package className="h-5 w-5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 line-clamp-1">
                        {listing.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {new Date(listing.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">
                      ₦{listing.price.toFixed(2)}
                    </p>
                    <span
                      className={`inline-flex mt-1 items-center rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${listing.status === "published" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}
                    >
                      {listing.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-6">
          <h3 className="text-base font-semibold leading-6 text-slate-900 mb-6">
            Quick Actions
          </h3>
          <div className="space-y-4">
            <Link
              href="/admin/listings/create"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-blue-500 hover:bg-blue-50 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-100 p-2 group-hover:bg-blue-600 transition-colors">
                  <Plus className="h-5 w-5 text-blue-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Add New Listing
                  </p>
                  <p className="text-xs text-slate-500">
                    Create a new account for sale
                  </p>
                </div>
              </div>
            </Link>

            <Link
              href="/admin/listings"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-blue-500 hover:bg-blue-50 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-slate-100 p-2 group-hover:bg-blue-600 transition-colors">
                  <ShoppingBag className="h-5 w-5 text-slate-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Manage Inventory
                  </p>
                  <p className="text-xs text-slate-500">
                    Update prices and stock
                  </p>
                </div>
              </div>
            </Link>

            <Link
              href="/"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-blue-500 hover:bg-blue-50 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-slate-100 p-2 group-hover:bg-blue-600 transition-colors">
                  <Eye className="h-5 w-5 text-slate-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    View Live Store
                  </p>
                  <p className="text-xs text-slate-500">
                    See what your customers see
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
