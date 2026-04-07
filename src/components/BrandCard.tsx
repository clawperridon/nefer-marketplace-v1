import Link from 'next/link';
import Image from 'next/image';
import { Brand } from '@/types';
import { getProductsByBrand } from '@/lib/db';

interface BrandCardProps {
  brand: Brand;
}

export default function BrandCard({ brand }: BrandCardProps) {
  const productCount = getProductsByBrand(brand.id).length;

  return (
    <Link href={`/brands/${brand.slug}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {/* Banner */}
        <div className="relative h-32 bg-gray-100">
          {brand.banner_url ? (
            <Image
              src={brand.banner_url}
              alt={brand.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-gray-200 to-gray-300" />
          )}
        </div>

        {/* Content */}
        <div className="p-4 -mt-10 relative">
          {/* Logo */}
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-white bg-white shadow-sm">
            {brand.logo_url ? (
              <Image
                src={brand.logo_url}
                alt={brand.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-2xl font-serif">{brand.name.charAt(0)}</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900 group-hover:text-accent transition-colors">
                {brand.name}
              </h3>
              {brand.verified && (
                <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{brand.description}</p>
            <p className="text-xs text-gray-400 mt-2">{productCount} products</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
