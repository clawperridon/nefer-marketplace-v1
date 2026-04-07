import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProductById, getBrandById } from '@/lib/db';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const brand = getBrandById(product.brand_id);

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/marketplace" className="text-gray-500 hover:text-primary">
                Marketplace
              </Link>
            </li>
            <li className="text-gray-300">/</li>
            <li>
              <Link href={`/brands/${brand?.slug}`} className="text-gray-500 hover:text-primary">
                {brand?.name}
              </Link>
            </li>
            <li className="text-gray-300">/</li>
            <li className="text-gray-900">{product.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-white rounded-lg overflow-hidden">
              <Image
                src={product.images[0] || '/placeholder.jpg'}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <div key={index} className="relative aspect-square bg-white rounded overflow-hidden">
                    <Image
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <Link
              href={`/brands/${brand?.slug}`}
              className="text-accent hover:underline text-sm"
            >
              {brand?.name}
            </Link>
            
            <h1 className="font-serif text-3xl mt-2 mb-4">{product.title}</h1>
            
            <p className="text-2xl font-bold mb-6">€{product.price.toFixed(2)}</p>

            <div className="border-t border-b py-4 mb-6">
              <h2 className="font-semibold mb-2">Description</h2>
              <p className="text-gray-600">{product.description}</p>
            </div>

            <div className="space-y-4">
              <button className="w-full bg-primary text-white py-3 rounded hover:bg-primary-light transition-colors">
                Add to Cart
              </button>
              <button className="w-full border border-primary py-3 rounded hover:bg-gray-100 transition-colors">
                Contact Seller
              </button>
            </div>

            {/* Brand Info */}
            {brand && (
              <div className="mt-8 p-4 bg-white rounded-lg">
                <h3 className="font-semibold mb-2">About the Brand</h3>
                <div className="flex items-center gap-3">
                  {brand.logo_url && (
                    <Image
                      src={brand.logo_url}
                      alt={brand.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{brand.name}</span>
                      {brand.verified && (
                        <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <Link
                      href={`/brands/${brand.slug}`}
                      className="text-sm text-accent hover:underline"
                    >
                      View Brand
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
