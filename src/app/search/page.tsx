import { SlidersHorizontal, ChevronDown } from "lucide-react";

export default function SearchPage() {
  return (
    <div className="flex flex-col md:flex-row gap-8 py-8 w-full">
      {/* Mobile Filter Toggle (Hidden on Desktop) */}
      <div className="md:hidden flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-bold text-slate-900">Search Results</h1>
        <button className="flex items-center gap-2 rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </div>

      {/* Sidebar: Filters (Hidden on Mobile by default) */}
      <aside className="hidden md:block w-64 shrink-0">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Filters</h2>

        {/* Filter Group: Category */}
        <div className="mb-8 border-b border-slate-200 pb-8">
          <h3 className="font-medium text-slate-900 mb-4">Category</h3>
          <div className="space-y-3">
            {[
              "Premium Accounts",
              "Starter Accounts",
              "Aged Accounts",
              "Exclusive Drops",
            ].map((category) => (
              <label key={category} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-slate-600">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Filter Group: Availability */}
        <div className="mb-8 border-b border-slate-200 pb-8">
          <h3 className="font-medium text-slate-900 mb-4">Availability</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-slate-600">Available Now</span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-slate-600">Include Sold Out</span>
            </label>
          </div>
        </div>
      </aside>

      {/* Main Content: Search Bar, Sorting & Results */}
      <div className="flex-1">
        {/* Desktop Header & Sorting */}
        <div className="hidden md:flex items-center justify-between mb-6 pb-6 border-b border-slate-200">
          <h1 className="text-2xl font-bold text-slate-900">Search Results</h1>

          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Sort by:</span>
            <button className="flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Newest <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search Results Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* We will populate this later using the same card design from FeaturedListings */}
          <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-xl">
            <p className="text-slate-500">
              No results found yet. (Database connection pending!)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
