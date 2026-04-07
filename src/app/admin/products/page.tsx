"use client";

import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Product } from '@/types';
import { getPendingProducts, getBrandById, approveProduct, rejectProduct } from '@/lib/db';

export default function AdminProductsPage() {
  const [products, setProducts] = useState(getPendingProducts());

  const handleApprove = (id: string) => {
    approveProduct(id);
    setProducts(getPendingProducts());
  };

  const handleReject = (id: string) => {
    rejectProduct(id);
    setProducts(getPendingProducts());
  };

  return (
    <div className="min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 p-8 bg-surface">
        <h1 className="text-3xl font-serif mb-8">Product Approvals</h1>

        {products.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-gray-500 text-lg">No pending products to review.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {products.map((product) => (
              <ProductReviewCard
                key={product.id}
                product={product}
                onApprove={() => handleApprove(product.id)}
                onReject={() => handleReject(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ProductReviewCardProps {
  product: Product;
  onApprove: () => void;
  onReject: () => void;
}

function ProductReviewCard({ product, onApprove, onReject }: ProductReviewCardProps) {
  const brand = getBrandById(product.brand_id);

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Product Image */}
        <div className="md:w-64 h-48 bg-gray-100 flex-shrink-0">
          {product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-semibold">{product.title}</h3>
              {brand && (
                <p className="text-gray-500 text-sm">
                  Brand: <span className="text-accent">{brand.name}</span>
                </p>
              )}
            </div>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
              Pending
            </span>
          </div>

          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold">€{product.price.toFixed(2)}</span>
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded">
              {product.category}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onApprove}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
            >
              Approve
            </button>
            <button
              onClick={onReject}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
