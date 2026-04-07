import Link from 'next/link';

export default function DashboardSidebar() {
  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-16">
      <nav className="p-4 space-y-1">
        <Link
          href="/dashboard"
          className="block px-4 py-2 rounded hover:bg-gray-100"
        >
          Overview
        </Link>
        <Link
          href="/dashboard/products"
          className="block px-4 py-2 rounded hover:bg-gray-100"
        >
          Products
        </Link>
        <Link
          href="/dashboard/analytics"
          className="block px-4 py-2 rounded hover:bg-gray-100"
        >
          Analytics
        </Link>
        <Link
          href="/dashboard/subscription"
          className="block px-4 py-2 rounded hover:bg-gray-100"
        >
          Subscription
        </Link>
        <Link
          href="/dashboard/profile"
          className="block px-4 py-2 rounded hover:bg-gray-100"
        >
          Profile
        </Link>
      </nav>
    </aside>
  );
}
