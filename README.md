# NEFER - Fashion Marketplace Platform

NEFER is a Next.js-based fashion marketplace platform connecting emerging brands with fashion-conscious customers.

## Features

- **Marketplace**: Browse and filter products by category and price
- **Brands Directory**: Discover emerging fashion brands
- **User Dashboard**: Manage your products and subscription
- **Admin Panel**: Approve brands and products
- **Community**: Social feed for brands and customers

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (with mock data for development)
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   cd nefer-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (optional for development):
   ```bash
   cp .env.example .env.local
   ```

   For Supabase integration, add:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   ├── brands/           # Brand pages
│   ├── community/       # Community page
│   ├── dashboard/       # User dashboard
│   ├── marketplace/     # Product marketplace
│   └── product/         # Individual product pages
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   ├── BrandCard.tsx
│   ├── FilterSidebar.tsx
│   └── ...
├── lib/                  # Utility functions
│   ├── db.ts            # Mock database and helpers
│   └── supabase.ts      # Supabase client
└── types/               # TypeScript type definitions
    └── index.ts
```

## Available Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/marketplace` | Product marketplace |
| `/brands` | Brand directory |
| `/community` | Community feed |
| `/dashboard` | User dashboard |
| `/dashboard/products` | Manage products |
| `/dashboard/subscription` | Subscription management |
| `/admin` | Admin dashboard |
| `/admin/products` | Product approvals |
| `/admin/brands` | Brand approvals |

## Mock Data

The project includes mock data in `src/lib/db.ts` for development. To switch to a real Supabase backend:

1. Create a Supabase project
2. Set up the database schema
3. Add environment variables
4. Update the data fetching functions

## License

MIT
