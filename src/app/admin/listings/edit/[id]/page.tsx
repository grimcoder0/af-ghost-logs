"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2, ArrowLeft, ImagePlus, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function EditListingPage() {
  const { id } = useParams();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState("published");
  const [isFeatured, setIsFeatured] = useState(false);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);

  const [newImageFile, setNewImageFile] = useState<File | null>(null);
  const [newImagePreview, setNewImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function load() {
      // Fetch categories via direct REST API — most reliable method
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/categories?select=id,name&order=name.asc`,
          {
            headers: {
              apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
              Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}`,
            },
          },
        );
        const data = await res.json();
        if (Array.isArray(data)) setCategories(data);
      } catch (err) {
        console.error("Failed to load categories:", err);
      }

      // Fetch the listing data
      const { data: listing } = await supabase
        .from("listings")
        .select("*")
        .eq("id", id)
        .single();

      if (listing) {
        setTitle(listing.title);
        setDescription(listing.description);
        setCategoryId(listing.category_id || "");
        setPrice(listing.price?.toString() || "");
        setStock(listing.stock_quantity?.toString() || "");
        setStatus(listing.status || "published");
        setIsFeatured(listing.is_featured || false);
        setExistingImageUrl(listing.preview_image_url);
      }

      setIsLoading(false);
    }
    load();
  }, [id]);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setNewImageFile(file);
    setNewImagePreview(URL.createObjectURL(file));
  }

  function removeNewImage() {
    setNewImageFile(null);
    setNewImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    let preview_image_url = existingImageUrl;

    if (newImageFile) {
      const fileExt = newImageFile.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("listing-images")
        .upload(fileName, newImageFile, { upsert: true });

      if (uploadError) {
        setError(`Image upload failed: ${uploadError.message}`);
        setIsSubmitting(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from("listing-images")
        .getPublicUrl(uploadData.path);
      preview_image_url = urlData.publicUrl;
    }

    const { error: updateError } = await supabase
      .from("listings")
      .update({
        title,
        description,
        category_id: categoryId,
        price: parseFloat(price),
        stock_quantity: parseInt(stock),
        status,
        is_featured: isFeatured,
        preview_image_url,
      })
      .eq("id", id);

    setIsSubmitting(false);

    if (updateError) {
      setError(updateError.message);
    } else {
      router.push("/admin/listings");
      router.refresh();
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6 pb-12">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/listings"
          className="rounded-full p-2 hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-slate-600" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Edit Listing
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Update the details for this listing.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-600/20">
              {error}
            </div>
          )}

          {/* Section 1: Image */}
          <div className="space-y-4 border-b border-slate-100 pb-8">
            <h3 className="text-lg font-semibold text-slate-900">1. Media</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Preview Image
              </label>
              {newImagePreview ? (
                <div className="relative w-64 h-48 rounded-xl overflow-hidden ring-1 ring-slate-200">
                  <Image
                    src={newImagePreview}
                    alt="New preview"
                    fill
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeNewImage}
                    className="absolute top-2 right-2 rounded-full bg-white/90 p-1.5 shadow-sm hover:bg-red-50"
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </button>
                  <span className="absolute bottom-2 left-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
                    New
                  </span>
                </div>
              ) : existingImageUrl ? (
                <div className="relative w-64 h-48 rounded-xl overflow-hidden ring-1 ring-slate-200">
                  <img
                    src={existingImageUrl}
                    alt="Current"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-xl"
                  >
                    <span className="text-white text-sm font-semibold">
                      Replace Image
                    </span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 px-6 py-12 hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group"
                >
                  <ImagePlus className="h-10 w-10 text-slate-400 group-hover:text-blue-500" />
                  <p className="mt-3 text-sm font-medium text-slate-700">
                    Click to upload image
                  </p>
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Section 2: Details */}
          <div className="space-y-6 border-b border-slate-100 pb-8">
            <h3 className="text-lg font-semibold text-slate-900">
              2. Basic Details
            </h3>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Listing Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Category{" "}
                {categories.length === 0 && (
                  <span className="text-xs text-amber-500 ml-2">
                    (Loading...)
                  </span>
                )}
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
                className="mt-2 block w-full sm:w-1/2 rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 bg-white"
              >
                <option value="">Select a category...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Section 3: Pricing */}
          <div className="space-y-6 border-b border-slate-100 pb-8">
            <h3 className="text-lg font-semibold text-slate-900">
              3. Pricing & Inventory
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Price (₦)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Visibility */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-slate-900">
              4. Visibility
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 bg-white"
                >
                  <option value="published">
                    Published (Visible in store)
                  </option>
                  <option value="hidden">Hidden (Only via direct link)</option>
                  <option value="draft">Draft (Admin only)</option>
                </select>
              </div>
              <div className="flex items-end pb-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Mark as Featured (Show on Homepage)
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6 flex justify-end gap-4 border-t border-slate-100">
            <Link
              href="/admin/listings"
              className="rounded-xl bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:opacity-50 transition-colors"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isSubmitting ? "Saving Changes..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
