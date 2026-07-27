"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2, ShieldAlert, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // 1. Sign them in
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError) {
      setError("Invalid credentials");
      setIsSubmitting(false);
      return;
    }

    // 2. VERY IMPORTANT: Check if they are ACTUALLY an admin
    if (authData.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .single();

      if (profile?.role !== "admin" && profile?.role !== "super_admin") {
        // If they are just a normal user, log them out and reject them!
        await supabase.auth.signOut();
        setError("ACCESS DENIED: You do not have administrator privileges.");
        setIsSubmitting(false);
        return;
      }
    }

    // 3. Success! Let them into the CMS
    setIsSubmitting(false);
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 sm:px-6 lg:px-8 w-full">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-slate-900 p-10 shadow-2xl ring-1 ring-slate-800">
        <div className="flex flex-col items-center text-center">
          <div className="rounded-full bg-blue-600/10 p-3 mb-4">
            <Lock className="h-8 w-8 text-blue-500" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            System Access
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Restricted area. Authorized personnel only.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {error && (
            <div className="flex items-center gap-3 rounded-xl bg-red-500/10 p-4 text-sm text-red-400 ring-1 ring-red-500/20">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium leading-6 text-slate-300"
              >
                Admin Email Address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="block w-full rounded-xl border-0 bg-slate-950 py-2.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-800 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium leading-6 text-slate-300"
              >
                Master Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="block w-full rounded-xl border-0 bg-slate-950 py-2.5 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-800 focus:ring-2 focus:ring-inset focus:ring-blue-500 sm:text-sm sm:leading-6"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full justify-center items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:opacity-50 transition-colors"
            >
              {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
              {isSubmitting ? "Authenticating..." : "Secure Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
