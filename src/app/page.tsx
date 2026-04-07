import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import BrandCard from '@/components/BrandCard';
import { getApprovedProducts, brands } from '@/lib/db';

export default function HomePage() {
  const products = getApprovedProducts();
  const featuredProducts = products.slice(0, 4);
  const featuredBrands = brands.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-primary text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-7xl tracking-wider mb-6">
            NEFER
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover emerging fashion brands from around the world
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/marketplace"
              className="bg-accent text-primary px-8 py-3 rounded hover:bg-accent-light transition-colors"
            >
              Explore Marketplace
            </Link>
            <Link
              href="/register"
              className="border border-white px-8 py-3 rounded hover:bg-white hover:text-primary transition-colors"
            >
              Join as a Brand
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif text-3xl">Featured Brands</h2>
            <Link href="/brands" className="text-accent hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBrands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif text-3xl">New Arrivals</h2>
            <Link href="/marketplace" className="text-accent hover:underline">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-6">
            Subscribe to our newsletter for the latest brands and collections
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded text-primary"
            />
            <button
              type="submit"
              className="bg-accent text-primary px-6 py-2 rounded hover:bg-accent-light transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
