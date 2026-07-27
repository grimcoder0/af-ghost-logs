"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  User,
  Search,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-orange-500/50 group-hover:ring-orange-500 transition-all">
                <img
                  src="/logo.png"
                  alt="AF GHOST LOGS Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-xl font-black tracking-wider text-white">
                AF GHOST <span className="text-orange-500">LOGS</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center gap-8">
              <Link
                href="/listings"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Marketplace
              </Link>

              <div className="flex items-center gap-4 border-l border-slate-800 pl-8">
                <button className="text-slate-400 hover:text-white transition-colors">
                  <Search className="h-5 w-5" />
                </button>
                <button className="text-slate-400 hover:text-white transition-colors">
                  <ShoppingBag className="h-5 w-5" />
                </button>

                {user ? (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center gap-2 text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/login"
                      className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-500 transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)]"
                    >
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-300 hover:text-white"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
