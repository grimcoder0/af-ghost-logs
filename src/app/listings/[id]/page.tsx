"use client";

import AuthGuard from "@/components/AuthGuard";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import {
  Loader2,
  ShoppingCart,
  ArrowLeft,
  ShieldCheck,
  Zap,
  Heart,
  MessageCircle,
  Send,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

export default function SingleListingPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [listing, setListing] = useState<any>(null);
  const [categoryName, setCategoryName] = useState("Digital");
  const [isLoading, setIsLoading] = useState(true);

  // New state to show contact buttons instead of checkout
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    async function fetchListing() {
      if (!id) return;

      const { data, error } = await supabase
        .from("listings")
        .select("*")
        .eq("id", id)
        .single();

      if (error || !data) {
        setIsLoading(false);
        return;
      }
      setListing(data);

      if (data.category_id) {
        const { data: catData } = await supabase
          .from("categories")
          .select("name")
          .eq("id", data.category_id)
          .single();

        if (catData) setCategoryName(catData.name);
      }

      setIsLoading(false);
    }
    fetchListing();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h2 className="text-2xl font-bold text-slate-900">Listing Not Found</h2>
        <p className="mt-2 text-slate-500">
          This product might have been removed or doesn't exist.
        </p>
        <Link
          href="/listings"
          className="mt-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Marketplace
        </Link>
      </div>
    );
  }

  // Pre-fill the WhatsApp message with the product title
  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in buying: ${listing.title} (Price: ₦${listing.price})`,
  );

  return (
    <AuthGuard>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 w-full">
      <Link
        href="/listings"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Marketplace
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Image */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200">
            <img
              src={listing.preview_image_url || "/placeholder-image.jpg"}
              alt={listing.title}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/800x600/e2e8f0/94a3b8?text=No+Image";
              }}
            />
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/10">
              {categoryName}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
                listing.stock_quantity > 0
                  ? "bg-green-50 text-green-700 ring-green-600/20"
                  : "bg-red-50 text-red-700 ring-red-600/10"
              }`}
            >
              {listing.stock_quantity > 0
                ? `${listing.stock_quantity} in stock`
                : "Out of stock"}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl mb-4">
            {listing.title}
          </h1>

          <p className="text-3xl font-bold text-orange-600 mb-6">
            ₦{listing.price.toFixed(2)}
          </p>

          <div className="prose prose-slate prose-sm sm:prose-base mb-8">
            <p className="text-slate-600 leading-relaxed">
              {listing.description}
            </p>
          </div>

          {/* Action Buttons - dynamic swap */}
          <div className="mt-auto border-t border-slate-200 pt-8">
            {!showContact ? (
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowContact(true)}
                  disabled={listing.stock_quantity === 0}
                  className="flex-1 flex justify-center items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 hover:shadow-blue-500/40 disabled:opacity-50 disabled:shadow-none transition-all"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {listing.stock_quantity === 0 ? "Out of Stock" : "Buy Now"}
                </button>
                <button className="flex justify-center items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-all">
                  <Heart className="h-5 w-5 text-slate-400 hover:text-red-500 transition-colors" />
                  Save
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Choose how you want to buy:
                </h3>

                {/* 1. WhatsApp Button */}
                <a
                  href={`https://wa.me/+2348083991937?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-[#25D366] px-6 py-4 text-base font-semibold text-white shadow-md hover:bg-[#20bd5a] transition-all"
                >
                  <MessageCircle className="h-5 w-5" />
                  Buy via WhatsApp
                </a>

                {/* 2. Telegram Button */}
                <a
                  href="https://t.me/YOURUSERNAMEHERE"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-[#0088cc] px-6 py-4 text-base font-semibold text-white shadow-md hover:bg-[#007ab8] transition-all"
                >
                  <Send className="h-5 w-5" />
                  Buy via Telegram
                </a>

                {/* 3. Site Live Chat */}
                <button
                  onClick={() => alert("Live chat opening soon!")}
                  className="flex items-center gap-3 rounded-xl bg-slate-900 px-6 py-4 text-base font-semibold text-white shadow-md hover:bg-slate-800 transition-all"
                >
                  <MessageSquare className="h-5 w-5" />
                  Live Chat on Website
                </button>

                <button
                  onClick={() => setShowContact(false)}
                  className="mt-2 text-sm font-medium text-slate-500 hover:text-slate-900 text-center"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 mt-8 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3">
              <Zap className="h-5 w-5 text-yellow-500" />
              <span className="text-sm font-medium text-slate-700">
                Instant Digital Delivery
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium text-slate-700">
                Secure Transaction
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </AuthGuard>
  );
}
