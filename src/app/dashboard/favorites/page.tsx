'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Heart, Loader2, Package, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Fetch favorites with the related listing details
      const { data } = await supabase
        .from('favorites')
        .select(`
          id,
          listings (
            id,
            title,
            price,
            preview_image_url,
            status
          )
        `)
        .eq('user_id', session.user.id);

      if (data) {
        setFavorites(data);
      }
      setIsLoading(false);
    }

    loadFavorites();
  }, []);

  async function removeFavorite(favoriteId: string) {
    setFavorites(prev => prev.filter(f => f.id !== favoriteId));
    await supabase.from('favorites').delete().eq('id', favoriteId);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <Heart className="h-8 w-8 text-orange-600 fill-orange-600" />
          My Favorites
        </h1>
        <p className="mt-2 text-sm text-slate-600">All the accounts you've saved for later.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
        </div>
      ) : favorites.length === 0 ? (
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden text-center p-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 mb-4">
            <Heart className="h-8 w-8 text-slate-300" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">No favorites yet</h3>
          <p className="mt-2 text-sm text-slate-500 max-w-sm mx-auto">
            When you see an AF GHOST LOGS account you like, click the heart icon to save it here!
          </p>
          <div className="mt-8">
            <Link
              href="/listings"
              className="inline-flex items-center rounded-full bg-orange-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 transition-colors"
            >
              Browse Accounts
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((fav) => {
            const listing = fav.listings;
            if (!listing) return null;
            
            return (
              <div key={fav.id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg">
                <div className="h-48 w-full bg-slate-100 relative">
                  {listing.preview_image_url ? (
                    <img src={listing.preview_image_url} alt={listing.title} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Package className="h-10 w-10 text-slate-300" />
                    </div>
                  )}
                  <button 
                    onClick={() => removeFavorite(fav.id)}
                    className="absolute top-3 right-3 rounded-full bg-white p-2 shadow-md hover:bg-red-50 text-red-500 transition-colors"
                    title="Remove from favorites"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-1">{listing.title}</h3>
                    <p className="mt-1 text-lg font-black text-slate-900">₦{listing.price}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <Link
                      href={`/listings/${listing.id}`}
                      className="block w-full text-center rounded-lg bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-100 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
