"use client"; // Required because we are using a React Hook (useQuery)

import { Star, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePublishedListings } from "@/hooks/useListings";
import FavoriteButton from "@/components/FavoriteButton";

export default function FeaturedListings() {
  // Fetch real data from Supabase!
  const { data: listings, isLoading, isError } = usePublishedListings();

  return (
    <section className="py-16 bg-slate-50 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Featured Accounts
          </h2>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-12 text-red-600">
            Failed to load listings. Please check your database connection.
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && listings?.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No accounts available right now. Check back later!
          </div>
        )}

        {/* Real Data Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings?.map((listing) => (
            <div
              key={listing.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg"
            >
              <div className="h-48 w-full bg-slate-200 relative overflow-hidden">
                {listing.preview_image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={listing.preview_image_url}
                    alt={listing.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                ) : null}
                <div className={`flex h-full items-center justify-center ${listing.preview_image_url ? 'hidden' : ''}`}>
                  <span className="text-slate-400 text-sm">No Image</span>
                </div>
                
                <FavoriteButton listingId={listing.id} />

                {listing.is_featured && (
                  <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                    <Star className="h-3 w-3 fill-current" /> Featured
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {listing.title}
                    </h3>
                    <p className="text-lg font-bold text-slate-900">
                      ₦{listing.price}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {listing.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  {listing.stock_quantity > 0 ? (
                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                      {listing.stock_quantity} Available
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">
                      Sold Out
                    </span>
                  )}
                  {listing.stock_quantity > 0 ? (
                    <Link
                      href={`/listings/${listing.id}`}
                      className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
                    >
                      View Details
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm opacity-50 cursor-not-allowed"
                    >
                      Sold Out
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
