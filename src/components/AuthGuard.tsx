"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

export default function AuthGuard({
  children,
  requireAdmin = false,
}: {
  children: React.ReactNode;
  requireAdmin?: boolean;
}) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      // 1. If not logged in at all, kick to login
      if (!session) {
        router.push("/login");
        return;
      }

      // 2. If this is an Admin route, we must check their profile role
      if (requireAdmin) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .single();

        if (profile?.role !== "admin") {
          // Normal user trying to access admin? Kick them to dashboard
          router.push("/dashboard");
          return;
        }
      }

      // 3. If they passed the checks, reveal the page!
      setIsAuthorized(true);
    }

    checkAuth();
  }, [requireAdmin, router]);

  // Show a loading spinner while we verify their identity
  if (!isAuthorized) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return <>{children}</>;
}
