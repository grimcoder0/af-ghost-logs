'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function FavoriteButton({ listingId }: { listingId: string }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function checkStatus() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setIsLoading(false);
        return;
      }
      setUser(session.user);

      const { data } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', session.user.id)
        .eq('listing_id', listingId)
        .single();

      if (data) setIsFavorited(true);
      setIsLoading(false);
    }
    checkStatus();
  }, [listingId]);

  async function toggleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    if (!user) {
      alert("Please log in to save favorites!");
      return;
    }

    const previousState = isFavorited;
    setIsFavorited(!isFavorited); // Optimistic UI update

    if (previousState) {
      // Remove favorite
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('listing_id', listingId);
        
      if (error) {
        alert("Delete error: " + error.message);
        setIsFavorited(true); // Revert UI
      }
    } else {
      // Add favorite
      const { error } = await supabase
        .from('favorites')
        .insert({ user_id: user.id, listing_id: listingId });
        
      if (error) {
        alert("Insert error: " + error.message);
        setIsFavorited(false); // Revert UI
      }
    }
  }

  // Prevent flicker during load
  if (isLoading) return <div className="absolute top-3 right-3 h-9 w-9" />;

  return (
    <button
      onClick={toggleFavorite}
      className={`absolute top-3 right-3 rounded-full bg-white p-2 shadow-md transition-all ${
        isFavorited ? 'text-orange-600 hover:bg-orange-50' : 'text-slate-400 hover:text-orange-500 hover:bg-orange-50'
      }`}
      title={isFavorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart className={`h-4 w-4 ${isFavorited ? 'fill-orange-600' : ''}`} />
    </button>
  );
}
