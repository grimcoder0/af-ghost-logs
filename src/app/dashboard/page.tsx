'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { User, Package, Settings, Shield, Clock, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function UserDashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        router.push('/login');
        return;
      }

      // Fetch user profile info
      const { data: userProfile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (userProfile) {
        setProfile({ ...userProfile, email: session.user.email });
      }
      setIsLoading(false);
    }

    loadUser();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-orange-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Manage your account, view your purchases, and update settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 text-center">
            <div className="mx-auto h-24 w-24 rounded-full bg-orange-100 flex items-center justify-center mb-4">
              <User className="h-10 w-10 text-orange-600" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">{profile?.email?.split('@')[0]}</h2>
            <p className="text-sm text-slate-500 mb-6">{profile?.email}</p>
            
            <div className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              <Shield className="h-3.5 w-3.5" />
              Verified Account
            </div>
          </div>

          {/* Navigation Links */}
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 space-y-1">
            <button className="flex w-full items-center gap-3 rounded-lg bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-700">
              <Package className="h-5 w-5" />
              My Purchases
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Settings className="h-5 w-5 text-slate-400" />
              Account Settings
            </button>
            {profile?.role === 'admin' && (
              <Link href="/admin" className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors mt-4 border border-blue-100">
                <Shield className="h-5 w-5 text-blue-500" />
                Admin Panel
              </Link>
            )}
          </div>
        </div>

        {/* Right Column: Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-medium text-slate-500">Total Purchases</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">0</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-medium text-slate-500">Saved Items</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">0</p>
            </div>
          </div>

          {/* Recent Purchases List */}
          <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 px-6 py-5">
              <h3 className="text-base font-semibold leading-6 text-slate-900">Recent Purchases</h3>
            </div>
            <div className="p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 mb-4">
                <Package className="h-6 w-6 text-slate-400" />
              </div>
              <h3 className="text-sm font-semibold text-slate-900">No purchases yet</h3>
              <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
                When you buy an AF GHOST LOGS account, your login details and purchase history will appear right here.
              </p>
              <div className="mt-6">
                <Link
                  href="/listings"
                  className="inline-flex items-center rounded-full bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 transition-colors"
                >
                  Browse Store
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
