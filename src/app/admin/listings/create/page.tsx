"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2, ArrowLeft, ImagePlus, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CreateListingPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch categories using direct REST API — bypasses any JS client issues
  useEffect(() => {
    async function loadCategories() {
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
        if (Array.isArray(data)) {
          setCategories(data);
        }
      } catch (err) {
        console.error("Failed to load categories:", err);
      }
    }
    loadCategories();
  }, []);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const category_id = formData.get("category_id") as string;
    const price = parseFloat(formData.get("price") as string);
    const stock_quantity = parseInt(formData.get("stock_quantity") as string);
    const status = formData.get("status") as string;
    const is_featured = formData.get("is_featured") === "on";

    if (!category_id) {
      setError("Please select a category");
      setIsSubmitting(false);
      return;
    }

    let preview_image_url = null;

    if (imageFile) {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("listing-images")
        .upload(fileName, imageFile, { upsert: true });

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

    const { error: insertError } = await supabase.from("listings").insert([
      {
        title,
        description,
        category_id,
        price,
        stock_quantity,
        status,
        is_featured,
        preview_image_url,
      },
    ]);

    setIsSubmitting(false);

    if (insertError) {
      setError(insertError.message);
    } else {
      router.push("/admin/listings");
      router.refresh();
    }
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
            Create New Listing
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add a new digital asset to your store.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-600/20 font-medium">
              {error}
            </div>
          )}

          {/* Section 1: Media */}
          <div className="space-y-4 border-b border-slate-100 pb-8">
            <h3 className="text-lg font-semibold text-slate-900">1. Media</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Preview Image
              </label>
              {imagePreview ? (
                <div className="relative w-64 h-48 rounded-xl overflow-hidden ring-1 ring-slate-200 shadow-sm">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 rounded-full bg-white/90 p-1.5 shadow-sm hover:bg-red-50 transition-colors backdrop-blur-sm"
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 px-6 py-12 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer group"
                >
                  <ImagePlus className="h-10 w-10 text-slate-400 group-hover:text-blue-500 transition-colors" />
                  <p className="mt-3 text-sm font-medium text-slate-700">
                    Click to upload image
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    PNG, JPG, WEBP up to 5MB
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
              <label
                htmlFor="title"
                className="block text-sm font-medium text-slate-700"
              >
                Listing Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
                placeholder="e.g. Premium VIP Account"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                required
                className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
                placeholder="Describe the account features..."
              ></textarea>
            </div>

            <div>
              <label
                htmlFor="category_id"
                className="block text-sm font-medium text-slate-700"
              >
                Category{" "}
                {categories.length === 0 && (
                  <span className="text-xs text-amber-500 ml-2">
                    (Loading...)
                  </span>
                )}
              </label>
              <select
                id="category_id"
                name="category_id"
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
                <label
                  htmlFor="price"
                  className="block text-sm font-medium text-slate-700"
                >
                  Price (₦)
                </label>
                <input
                  type="number"
                  step="0.01"
                  id="price"
                  name="price"
                  required
                  className="mt-2 block w-full rounded-lg border-0 py-2.5 px-4 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600"
                  placeholder="29.99"
                />
              </div>
              <div>
                <label
                  htmlFor="stock_quantity"
                  className="block text-sm font-medium text-slate-700"
                >
                  Stock Quantity
                </label>
                <input
                  type="number"
                  id="stock_quantity"
                  name="stock_quantity"
                  required
                  min="0"
                  defaultValue={1}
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
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-slate-700"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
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
                    name="is_featured"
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
          <div className="pt-6 mt-6 flex justify-end gap-4 border-t border-slate-100">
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
              {isSubmitting ? "Saving to Database..." : "Create Listing"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
