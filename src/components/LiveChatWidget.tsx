'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  // Replace this with your actual WhatsApp number (include country code, no + or spaces)
  // For example: 2348000000000 (Nigeria)
  const whatsappNumber = '2348000000000'; 

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Redirect to WhatsApp with the pre-filled message
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 transition-all">
          {/* Header */}
          <div className="flex items-center justify-between bg-orange-600 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
                <MessageCircle className="h-5 w-5 text-white" />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-400 ring-2 ring-orange-600"></span>
              </div>
              <div>
                <h3 className="font-semibold text-sm">AF GHOST LOGS</h3>
                <p className="text-xs text-orange-100">Typically replies instantly</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-orange-100 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="bg-slate-50 p-4 h-64 overflow-y-auto flex flex-col justify-end">
            <div className="mb-4 flex gap-2">
              <div className="h-8 w-8 shrink-0 rounded-full bg-orange-100 flex items-center justify-center">
                <span className="text-xs font-bold text-orange-600">AF</span>
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-white p-3 text-sm text-slate-700 shadow-sm ring-1 ring-slate-100">
                Hey there! 👋 <br />
                Looking for a specific Free Fire account? Let us know how we can help!
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-100 bg-white p-4">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="w-full rounded-full border-0 bg-slate-100 px-4 py-2 text-sm text-slate-900 ring-1 ring-inset ring-slate-200 focus:ring-2 focus:ring-orange-600 outline-none"
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-600 text-white transition-colors hover:bg-orange-500 disabled:opacity-50"
              >
                <Send className="h-4 w-4 -ml-0.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-white shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all hover:scale-110 hover:bg-orange-500"
        >
          <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
        </button>
      )}
    </div>
  );
}
