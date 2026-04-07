import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { getBrandById } from '@/lib/db';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const brand = getBrandById(product.brand_id);

  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {/* Image */}
        <div className="relative aspect-[3/4] bg-gray-100">
          <Image
            src={product.images[0] || '/placeholder.jpg'}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-2 right-2 bg-white/80 px-2 py-1 text-xs rounded">
              +{product.images.length - 1}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-gray-500 mb-1">{brand?.name}</p>
          <h3 className="font-medium text-gray-900 group-hover:text-accent transition-colors">
            {product.title}
          </h3>
          <p className="mt-1 text-gray-900">€{product.price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}
