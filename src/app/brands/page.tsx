import BrandCard from '@/components/BrandCard';
import { brands } from '@/lib/db';

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl mb-4">Our Brands</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Discover emerging fashion brands from around the world. Each brand is carefully curated for quality and sustainability.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </div>
    </div>
  );
}
