# 🔥 AF GHOST LOGS — Free Fire Account Marketplace

A full-stack, production-ready web marketplace for buying and selling premium **Free Fire** game accounts. Built with Next.js 15, Supabase, and Tailwind CSS.

---

## 🌐 What This Site Does

**AF GHOST LOGS** is a trusted Free Fire account trading platform that has been in business for **5+ years**. The platform allows:

- 🛒 **Buyers** to browse, search, and purchase verified Free Fire accounts (Diamond Top-Ups, Elite Pass, Ranked Accounts, Skins & Bundles, and more)
- 💬 **WhatsApp-based payments** — customers contact the admin via WhatsApp to complete purchases
- 🎁 **Giveaways** — the platform runs regular account giveaways for the community
- 💰 **Account buying** — the platform also buys Free Fire accounts from serious sellers
- 👤 **User Dashboards** — registered buyers can track their purchased accounts, view credentials, manage favorites, and review order history
- 🔐 **Admin Panel** — a full CMS for the store owner to manage listings, fulfill orders, track sales, and manage users

---

## ✨ Features

### Public Site
- 🏠 Landing page with trust badges, giveaway info, and buy/sell CTAs
- 📦 Marketplace listing grid with categories and search
- 🔍 Individual account detail pages (login-protected)
- 🔒 User authentication (Sign Up / Log In / Sign Out)

### User Dashboard (/dashboard)
- 📋 Overview with account summary
- 🔑 **Purchased Accounts** — securely view login credentials for bought accounts
- ❤️ **Favorites** — save accounts you are interested in
- 🧾 **Order History** — full receipt and purchase log
- ⚙️ **Settings** — update username and profile

### Admin Panel (/admin)
- 📊 Analytics dashboard — total listings, users, revenue
- 📝 **Manage Listings** — full CRUD for all accounts
- 📦 **Orders and Revenue** — log WhatsApp sales, assign to buyers, deliver credentials
- 👥 **User Management** — view all registered users
- ⚙️ **Admin Settings** — configure WhatsApp number and store branding

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| **Next.js 15** (App Router) | Core framework — routing, SSR, page rendering |
| **React 18** | UI components and interactivity |
| **Tailwind CSS** | All styling and responsive design |
| **Supabase** | PostgreSQL database, authentication, and Row Level Security |
| **Lucide React** | Icon library used throughout the UI |
| **TanStack Query** | Server state management and data fetching |
| **TypeScript** | Type safety across the entire codebase |

---

## 🚀 Getting Started (Running Locally)

### Prerequisites

Make sure you have the following installed:
- Node.js v18 or higher
- npm v9 or higher
- A Supabase account and project

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/afghost-ff-logs.git
cd afghost-ff-logs
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a file named `.env.local` in the root of the project and add:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find both values in your Supabase project under:
**Project Settings > API > Project URL and anon public key**

### 4. Set Up the Database

Run the SQL scripts for these tables in order in your Supabase SQL Editor:
- profiles
- categories (with seed data)
- listings
- favorites
- orders

Full SQL scripts are documented in the project wiki or can be found in the /docs folder.

### 5. Set Your Admin Account

After registering on the site, run this in Supabase SQL Editor:

```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'your_email@example.com';
```

### 6. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## 📦 Key Dependencies

```json
{
  "next": "^15.0.0",
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "@supabase/supabase-js": "^2.0.0",
  "@tanstack/react-query": "^5.0.0",
  "lucide-react": "^0.400.0",
  "tailwindcss": "^3.0.0",
  "typescript": "^5.0.0"
}
```

Install all with: `npm install`

---

## 🌍 Deployment

Optimized for **Vercel**:

1. Push code to GitHub
2. Import repository on Vercel
3. Add environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
4. Deploy!

---

## 📞 Contact

For account purchases or to sell your Free Fire account:
- **WhatsApp:** +234 808 399 1937

---

> Built with love by AF GHOST LOGS — Trusted Free Fire Account Marketplace Since 2019
