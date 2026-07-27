import Link from "next/link";
import Categories from "@/components/Categories";
import FeaturedListings from "@/components/FeaturedListings";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Hero Section */}
      <div className="py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Welcome to <br className="hidden sm:block" />
          <span className="text-orange-600">AF GHOST LOGS</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
          Browse our verified, secure, and ready-to-use Free Fire accounts.
          Instant delivery and full support on every purchase.
        </p>
        <div className="mt-10 flex justify-center">
          <Link
            href="/listings"
            className="rounded-full bg-orange-600 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:bg-orange-500 transition-all"
          >
            Browse Accounts
          </Link>
        </div>
      </div>

      {/* New Sections */}
      <Categories />
      <FeaturedListings />
      {/* Hero Section */}
      <div className="py-24 text-center">
        <span className="inline-block mb-4 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-semibold text-orange-700 ring-1 ring-inset ring-orange-600/20">
          🏆 Trusted & Reliable for 5+ Years
        </span>
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          The #1 destination for <br className="hidden sm:block" />
          <span className="text-orange-600">Premium Free Fire Accounts</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
          We sell 100% legit, verified, and secure Free Fire accounts. Join our
          community for massive giveaways, instant delivery, and 24/7 support!
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/listings"
            className="rounded-full bg-orange-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 transition-all"
          >
            Buy Accounts
          </Link>
          <a
            href="https://wa.me/+2348083991937"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition-all"
          >
            Sell Your Account to Us
          </a>
        </div>
      </div>
    </div>
  );
}
