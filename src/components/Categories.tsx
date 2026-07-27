export default function Categories() {
  const categories = [
    "Premium Accounts",
    "Starter Accounts",
    "Aged Accounts",
    "Exclusive Drops",
  ];

  return (
    <section className="py-16 bg-white w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-6">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category}
              className="group relative flex h-32 cursor-pointer flex-col justify-center overflow-hidden rounded-2xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-blue-500"
            >
              <h3 className="text-base font-semibold text-slate-900 text-center group-hover:text-blue-600 transition-colors">
                {category}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
