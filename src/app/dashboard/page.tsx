import DashboardSidebar from '@/components/DashboardSidebar';
import { getBrandById, getSubscriptionByBrand, getProductsByBrand } from '@/lib/db';

export default function DashboardPage() {
  // Mock current brand (in real app, get from auth)
  const brandId = '1';
  const brand = getBrandById(brandId);
  const subscription = getSubscriptionByBrand(brandId);
  const products = getProductsByBrand(brandId);

  if (!brand) {
    return (
      <div className="min-h-screen flex">
        <DashboardSidebar />
        <div className="flex-1 p-8">
          <p>Please log in to view your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-serif mb-8">Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Total Products</p>
            <p className="text-3xl font-bold">{products.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Total Views</p>
            <p className="text-3xl font-bold">1,234</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Subscription</p>
            <p className="text-3xl font-bold capitalize">{subscription?.tier || 'Free'}</p>
          </div>
        </div>

        {/* Recent Products */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Products</h2>
          <div className="space-y-4">
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center justify-between border-b pb-4">
                <div>
                  <p className="font-medium">{product.title}</p>
                  <p className="text-sm text-gray-500">€{product.price.toFixed(2)}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded ${
                  product.status === 'approved' ? 'bg-green-100 text-green-800' :
                  product.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {product.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
