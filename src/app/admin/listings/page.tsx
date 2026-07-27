"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Search, Edit, Trash2, Loader2, Star } from "lucide-react";
import Link from "next/link";

interface Listing {
  id: string;
  title: string;
  price: number;
  stock_quantity: number;
  status: string;
  is_featured: boolean;
  preview_image_url: string | null;
  category_id: string;
}

export default function AdminListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchListings() {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setListings(data);
    setIsLoading(false);
  }

  useEffect(() => {
    fetchListings();
  }, []);

  async function handleDelete(id: string, title: string) {
    if (
      !confirm(
        `Are you sure you want to permanently delete "${title}"? This cannot be undone.`,
      )
    )
      return;

    setDeletingId(id);
    const { error } = await supabase.from("listings").delete().eq("id", id);

    if (error) {
      alert(`Delete failed: ${error.message}`);
    } else {
      setListings((prev) => prev.filter((l) => l.id !== id));
    }
    setDeletingId(null);
  }

  const filtered = listings.filter((l) =>
    l.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      published: "bg-green-100 text-green-800",
      hidden: "bg-slate-100 text-slate-700",
      draft: "bg-yellow-100 text-yellow-800",
    };
    return (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${styles[status] || styles.draft}`}
      >
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Manage Listings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {listings.length} total listings in your store
          </p>
        </div>
        <Link
          href="/admin/listings/create"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create New Listing
        </Link>
      </div>

      {/* Search Toolbar */}
      <div className="flex gap-4 bg-white p-4 rounded-xl shadow-sm ring-1 ring-slate-200">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search listings by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border-0 py-2 pl-10 pr-4 text-sm text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        {isLoading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-slate-500 font-medium">
              {searchQuery
                ? "No listings match your search."
                : "No listings yet. Create your first one!"}
            </p>
            {!searchQuery && (
              <Link
                href="/admin/listings/create"
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-500"
              >
                + Create a Listing
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Listing
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {filtered.map((listing) => (
                  <tr
                    key={listing.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    {/* Listing Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                          {listing.preview_image_url ? (
                            <img
                              src={listing.preview_image_url}
                              alt={listing.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="h-full w-full bg-slate-200" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                              {listing.title}
                            </p>
                            {listing.is_featured && (
                              <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-400 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            ID: {listing.id.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">
                      ₦{listing.price.toFixed(2)}
                    </td>

                    {/* Stock */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {listing.stock_quantity > 0 ? (
                        <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                          {listing.stock_quantity} in stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-md bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
                          Out of stock
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {statusBadge(listing.status)}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/listings/edit/${listing.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                        >
                          <Edit className="h-3.5 w-3.5" /> Edit
                        </Link>
                        <button
                          onClick={() =>
                            handleDelete(listing.id, listing.title)
                          }
                          disabled={deletingId === listing.id}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 transition-colors disabled:opacity-50"
                        >
                          {deletingId === listing.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
