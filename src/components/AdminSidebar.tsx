import Link from 'next/link';

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-primary text-white h-screen sticky top-16">
      <nav className="p-4 space-y-1">
        <Link
          href="/admin"
          className="block px-4 py-2 rounded hover:bg-primary-light"
        >
          Dashboard
        </Link>
        <Link
          href="/admin/brands"
          className="block px-4 py-2 rounded hover:bg-primary-light"
        >
          Brand Approvals
        </Link>
        <Link
          href="/admin/products"
          className="block px-4 py-2 rounded hover:bg-primary-light"
        >
          Product Approvals
        </Link>
        <Link
          href="/admin/users"
          className="block px-4 py-2 rounded hover:bg-primary-light"
        >
          Users
        </Link>
        <Link
          href="/admin/subscriptions"
          className="block px-4 py-2 rounded hover:bg-primary-light"
        >
          Subscriptions
        </Link>
      </nav>
    </aside>
  );
}
