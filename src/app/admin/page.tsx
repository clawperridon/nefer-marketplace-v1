import AdminSidebar from '@/components/AdminSidebar';
import { brands, products } from '@/lib/db';

export default function AdminPage() {
  const pendingBrands = brands.filter(b => !b.verified);
  const pendingProducts = products.filter(p => p.status === 'pending');

  return (
    <div className="min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 p-8 bg-surface">
        <h1 className="text-3xl font-serif mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Total Brands</p>
            <p className="text-3xl font-bold">{brands.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Total Products</p>
            <p className="text-3xl font-bold">{products.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Pending Approvals</p>
            <p className="text-3xl font-bold">{pendingBrands.length + pendingProducts.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Verified Brands</p>
            <p className="text-3xl font-bold">{brands.filter(b => b.verified).length}</p>
          </div>
        </div>

        {/* Pending Items */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Pending Brands</h2>
              <a href="/admin/brands" className="text-accent hover:underline text-sm">
                View All
              </a>
            </div>
            <div className="space-y-3">
              {pendingBrands.length > 0 ? (
                pendingBrands.map((brand) => (
                  <div key={brand.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium">{brand.name}</p>
                      <p className="text-sm text-gray-500">{brand.description.slice(0, 50)}...</p>
                    </div>
                    <a
                      href="/admin/brands"
                      className="text-accent hover:underline text-sm"
                    >
                      Review
                    </a>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No pending brands</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Pending Products</h2>
              <a href="/admin/products" className="text-accent hover:underline text-sm">
                View All
              </a>
            </div>
            <div className="space-y-3">
              {pendingProducts.length > 0 ? (
                pendingProducts.map((product) => (
                  <div key={product.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium">{product.title}</p>
                      <p className="text-sm text-gray-500">€{product.price.toFixed(2)}</p>
                    </div>
                    <a
                      href="/admin/products"
                      className="text-accent hover:underline text-sm"
                    >
                      Review
                    </a>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No pending products</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
