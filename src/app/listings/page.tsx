"use client";

import { useState, useEffect, useMemo } from "react";
import { usePublishedListings, Listing } from "@/hooks/useListings";
import { supabase } from "@/lib/supabase";
import { Search, Filter, Loader2, Star, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function MarketplacePage() {
  const { data: listings, isLoading, error } = usePublishedListings();
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );

  // Filtering states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">(
    "newest",
  );

  // Fetch categories for the sidebar filter
  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase.from("categories").select("id, name");
      if (data) setCategories(data);
    }
    fetchCategories();
  }, []);

  // Filter and sort the listings instantly on the client side
  const filteredListings = useMemo(() => {
    if (!listings) return [];

    let filtered = [...listings];

    // 1. Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q),
      );
    }

    // 2. Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter((l) => l.category_id === selectedCategory);
    }

    // 3. Sorting
    if (sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [listings, searchQuery, selectedCategory, sortBy]);

  if (error) {
    return (
      <div className="p-8 text-center text-red-500">
        Failed to load listings.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
      {/* Header & Search/Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Marketplace
          </h1>
          <p className="text-slate-600 mt-1">
            Discover premium accounts and digital assets
          </p>
        </div>

        <div className="flex flex-col sm:flex-row w-full md:w-auto items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search listings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all shadow-sm"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full sm:w-auto rounded-full border border-slate-300 bg-white py-2 pl-4 pr-8 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm"
          >
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sticky top-24 shadow-sm">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
              <Filter className="h-4 w-4 text-blue-600" />
              Categories
            </h3>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                  selectedCategory === "all"
                    ? "bg-blue-50 text-blue-700 font-medium shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedCategory === category.id
                      ? "bg-blue-50 text-blue-700 font-medium shadow-sm"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Listings Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : filteredListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-24 text-center">
              <Search className="h-10 w-10 text-slate-400 mb-4" />
              <h3 className="text-lg font-medium text-slate-900">
                No listings found
              </h3>
              <p className="mt-1 text-sm text-slate-500 max-w-sm">
                We couldn't find anything matching your search. Try adjusting
                your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <Link
                  key={listing.id}
                  href={`/listings/${listing.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-xl hover:ring-blue-500 hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={
                        listing.preview_image_url || "/placeholder-image.jpg"
                      }
                      alt={listing.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/600x400/e2e8f0/94a3b8?text=No+Image";
                      }}
                    />
                    {listing.is_featured && (
                      <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-yellow-400/90 px-2.5 py-1 text-xs font-bold text-yellow-950 backdrop-blur-md shadow-sm">
                        <Star className="h-3 w-3 fill-yellow-950" />
                        FEATURED
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-semibold text-slate-900 line-clamp-1">
                        {listing.title}
                      </h3>
                      <p className="font-bold text-blue-600 shrink-0">
                        ${listing.price.toFixed(2)}
                      </p>
                    </div>

                    <p className="mt-2 text-sm text-slate-500 line-clamp-2 flex-1">
                      {listing.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                        {categories.find((c) => c.id === listing.category_id)
                          ?.name || "Digital"}
                      </span>
                      <button className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-blue-700 transition-colors">
                        <ShoppingCart className="h-4 w-4" />
                        View Item
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
