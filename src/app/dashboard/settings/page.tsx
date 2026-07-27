'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Settings as SettingsIcon, Loader2, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [username, setUsername] = useState('');

  useEffect(() => {
    async function loadProfile() {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setUser(session.user);
        const { data } = await supabase.from('profiles').select('username').eq('id', session.user.id).single();
        if (data && data.username) setUsername(data.username);
      }
      setIsLoading(false);
    }
    loadProfile();
  }, []);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setIsSaving(true);
    
    await supabase.from('profiles').update({ username }).eq('id', user.id);
    
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  }

  if (isLoading) return <div className="flex justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-orange-600" /></div>;

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
          <SettingsIcon className="h-8 w-8 text-orange-600" />
          Account Settings
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage your profile and account preferences.
        </p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-1">Profile Information</h2>
          <p className="text-sm text-slate-500 mb-6">Update your public display name.</p>
          
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address (Read Only)</label>
              <input
                type="email"
                id="email"
                disabled
                value={user?.email || ''}
                className="mt-1 block w-full rounded-md border-slate-300 bg-slate-50 text-slate-500 shadow-sm sm:text-sm px-3 py-2 border cursor-not-allowed"
              />
            </div>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-slate-700">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter a username"
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-3 py-2 border"
              />
            </div>
            <div className="pt-2 flex items-center gap-4">
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-md bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 transition-colors shadow-sm disabled:opacity-50"
              >
                {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                Save Changes
              </button>
              {showSuccess && (
                <span className="flex items-center gap-1.5 text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-md">
                  <CheckCircle2 className="h-4 w-4" /> Saved successfully
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
