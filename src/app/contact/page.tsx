import { Mail, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl py-16 px-4 sm:px-6 lg:px-8 w-full">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Contact Support</h1>
      <p className="text-lg text-slate-600 mb-12">
        Have a question about an account or need help with a recent purchase? We're here to help.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 text-center flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
            <Mail className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Email Support</h3>
          <p className="text-slate-600 mb-4">Drop us a line and we'll get back to you within 24 hours.</p>
          <a href="mailto:support@example.com" className="font-medium text-blue-600 hover:text-blue-500">
            support@example.com
          </a>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 text-center flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 mb-4">
            <MessageSquare className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Live Chat</h3>
          <p className="text-slate-600 mb-4">Available Monday through Friday, 9am to 5pm EST.</p>
          <button className="font-medium text-blue-600 hover:text-blue-500">
            Start a chat
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h2>
        <form className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="username" className="block text-sm font-medium leading-6 text-slate-900">Username</label>
              <input type="text" id="username" className="mt-2 block w-full rounded-md border-0 py-1.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
            </div>
            <div>
              <label htmlFor="order-id" className="block text-sm font-medium leading-6 text-slate-900">Order ID (Optional)</label>
              <input type="text" id="order-id" className="mt-2 block w-full rounded-md border-0 py-1.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium leading-6 text-slate-900">Message</label>
            <textarea id="message" rows={4} className="mt-2 block w-full rounded-md border-0 py-1.5 px-3 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600"></textarea>
          </div>
          <button type="submit" className="rounded-md bg-blue-600 px-8 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
