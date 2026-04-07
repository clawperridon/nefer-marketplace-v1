import DashboardSidebar from '@/components/DashboardSidebar';

export default function DashboardAnalyticsPage() {
  return (
    <div className="min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-serif mb-8">Analytics</h1>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Profile Views</p>
            <p className="text-3xl font-bold">1,234</p>
            <p className="text-sm text-green-600">+12% this month</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Product Views</p>
            <p className="text-3xl font-bold">5,678</p>
            <p className="text-sm text-green-600">+8% this month</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Favorites</p>
            <p className="text-3xl font-bold">89</p>
            <p className="text-sm text-green-600">+5% this month</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-gray-500 text-sm">Conversions</p>
            <p className="text-3xl font-bold">23</p>
            <p className="text-sm text-green-600">+15% this month</p>
          </div>
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Views Over Time</h2>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
              <p className="text-gray-400">Chart visualization</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Top Products</h2>
            <div className="space-y-4">
              {[
                { name: 'Signature Oversized Blazer', views: 456 },
                { name: 'Silk Midi Dress', views: 389 },
                { name: 'Premium Cotton Tee', views: 234 },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span>{item.name}</span>
                  <span className="font-medium">{item.views} views</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upgrade Prompt */}
        <div className="mt-8 bg-accent/10 border border-accent rounded-lg p-6">
          <h3 className="font-semibold mb-2">Unlock Full Analytics</h3>
          <p className="text-gray-600 mb-4">
            Upgrade to Growth or Pro to access detailed demographics, sales data, and export features.
          </p>
          <a
            href="/dashboard/subscription"
            className="inline-block bg-accent text-primary px-4 py-2 rounded hover:bg-accent-light transition-colors"
          >
            View Plans
          </a>
        </div>
      </div>
    </div>
  );
}
