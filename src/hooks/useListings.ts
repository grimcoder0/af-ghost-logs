import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";

// Define the shape of our Listing data based on your database schema
export interface Listing {
  id: string;
  title: string;
  description: string;
  category_id: string;
  preview_image_url: string;
  price: number;
  stock_quantity: number;
  status: "draft" | "hidden" | "published";
  is_featured: boolean;
}

export function usePublishedListings() {
  return useQuery({
    queryKey: ["listings", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      return data as Listing[];
    },
  });
}
