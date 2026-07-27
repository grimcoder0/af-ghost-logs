'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, Package, KeyRound, Copy, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function PurchasedPage() {
  const [purchased, setPurchased] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPurchased() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { data } = await supabase
        .from('orders')
        .select(`
          id,
          credentials,
          created_at,
          listings (
            id,
            title,
            preview_image_url
          )
        `)
        .eq('user_id', session.user.id)
        .eq('status', 'completed')
        .order('created_at', { ascending: false });

      if (data) setPurchased(data);
      setIsLoading(false);
    }
    fetchPurchased();
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
          <KeyRound className="h-8 w-8 text-orange-600" />
          Purchased Accounts
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Access the login credentials for all the accounts you've purchased.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
        </div>
      ) : purchased.length === 0 ? (
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 overflow-hidden text-center p-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 mb-4">
            <Package className="h-8 w-8 text-slate-300" />
          </div>
          <h3 className="text-base font-semibold text-slate-900">No purchases yet</h3>
          <p className="mt-2 text-sm text-slate-500 max-w-sm mx-auto">
            When you buy an account, its login credentials will securely appear here.
          </p>
          <div className="mt-8">
            <Link
              href="/listings"
              className="inline-flex items-center rounded-full bg-orange-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-500 transition-colors"
            >
              Browse Marketplace
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {purchased.map((item) => (
            <div key={item.id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center gap-4 p-5 border-b border-slate-100 bg-slate-50/50">
                <div className="h-16 w-16 overflow-hidden rounded-lg bg-slate-200 flex-shrink-0">
                  {item.listings?.preview_image_url ? (
                    <img src={item.listings.preview_image_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center"><Package className="h-6 w-6 text-slate-400" /></div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{item.listings?.title || 'Unknown Account'}</h3>
                  <p className="text-xs text-slate-500">Purchased on {new Date(item.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="p-6 bg-slate-900 text-white relative">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Account Credentials</span>
                  {item.credentials && (
                    <button 
                      onClick={() => copyToClipboard(item.credentials, item.id)}
                      className="flex items-center gap-1.5 text-xs font-medium text-orange-400 hover:text-orange-300 transition-colors bg-slate-800 px-3 py-1.5 rounded-md"
                    >
                      {copiedId === item.id ? <><CheckCircle2 className="h-3.5 w-3.5" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
                    </button>
                  )}
                </div>
                {item.credentials ? (
                  <pre className="text-sm font-mono whitespace-pre-wrap text-emerald-400 break-words">
                    {item.credentials}
                  </pre>
                ) : (
                  <div className="text-sm text-yellow-400 flex items-center gap-2 bg-yellow-400/10 p-3 rounded-lg border border-yellow-400/20">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Awaiting admin fulfillment. Credentials will appear here shortly.
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
