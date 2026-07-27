'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Search, Loader2, CheckCircle2 } from 'lucide-react';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedListingId, setSelectedListingId] = useState('');
  const [amount, setAmount] = useState('');
  const [credentials, setCredentials] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setIsLoading(true);
    // Fetch orders
    const { data: ordersData } = await supabase
      .from('orders')
      .select('*, profiles(username, email), listings(title)')
      .order('created_at', { ascending: false });
    
    if (ordersData) setOrders(ordersData);

    // Fetch users for dropdown
    const { data: usersData } = await supabase.from('profiles').select('*');
    if (usersData) setUsers(usersData);

    // Fetch active listings for dropdown
    const { data: listingsData } = await supabase.from('listings').select('*').eq('status', 'published');
    if (listingsData) setListings(listingsData);

    setIsLoading(false);
  }

  async function handleCreateOrder(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const orderNumber = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

    const { error } = await supabase.from('orders').insert({
      order_number: orderNumber,
      user_id: selectedUserId,
      listing_id: selectedListingId,
      amount: parseFloat(amount),
      status: 'completed',
      credentials: credentials,
      payment_method: 'whatsapp'
    });

    if (error) {
      alert('Error creating order: ' + error.message);
    } else {
      setShowModal(false);
      // Reset form
      setSelectedUserId('');
      setSelectedListingId('');
      setAmount('');
      setCredentials('');
      fetchData(); // Refresh list
    }
    setIsSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Orders</h1>
          <p className="text-sm text-slate-500">Manage customer purchases and fulfill credentials.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 transition-all"
        >
          <Plus className="h-4 w-4" />
          Log WhatsApp Sale
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Account</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">{order.order_number}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                      {order.profiles?.email || 'Unknown User'}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-900">{order.listings?.title || 'Unknown Item'}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-bold text-slate-900">₦{order.amount}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                      <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal for Creating Order */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Log WhatsApp Sale</h2>
            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Select Customer (User)</label>
                <select 
                  required
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                >
                  <option value="">-- Choose User --</option>
                  {users.map(u => <option key={u.id} value={u.id}>{u.email}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Select Account Sold</label>
                <select 
                  required
                  value={selectedListingId}
                  onChange={(e) => {
                    setSelectedListingId(e.target.value);
                    const listing = listings.find(l => l.id === e.target.value);
                    if (listing) setAmount(listing.price.toString());
                  }}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                >
                  <option value="">-- Choose Account --</option>
                  {listings.map(l => <option key={l.id} value={l.id}>{l.title} (₦{l.price})</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Amount Paid (₦)</label>
                <input 
                  type="number" 
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Account Login Credentials</label>
                <textarea 
                  required
                  value={credentials}
                  onChange={(e) => setCredentials(e.target.value)}
                  placeholder="Email: example@gmail.com&#10;Password: *****"
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 font-mono focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 h-24"
                />
                <p className="text-xs text-slate-500 mt-1">This will be securely shown to the buyer in their dashboard.</p>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="rounded-md px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex items-center gap-2 rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 disabled:opacity-50"
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                  Fulfill Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
