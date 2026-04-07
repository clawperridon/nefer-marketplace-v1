"use client";

import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import Image from 'next/image';
import { brands as allBrands } from '@/lib/db';

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState(allBrands);

  const handleVerify = (id: string) => {
    setBrands(brands.map(b => 
      b.id === id ? { ...b, verified: true } : b
    ));
  };

  const handleReject = (id: string) => {
    // In real app, this would remove or mark as rejected
    alert('Brand rejected');
  };

  return (
    <div className="min-h-screen flex">
      <AdminSidebar />
      <div className="flex-1 p-8 bg-surface">
        <h1 className="text-3xl font-serif mb-8">Brand Approvals</h1>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Brand</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Owner</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {brands.map((brand) => (
                <tr key={brand.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {brand.logo_url && (
                        <Image
                          src={brand.logo_url}
                          alt={brand.name}
                          width={40}
                          height={40}
                          className="rounded-full"
                        />
                      )}
                      <div>
                        <p className="font-medium">{brand.name}</p>
                        <p className="text-sm text-gray-500">{brand.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm">Owner ID: {brand.owner_id}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded ${
                      brand.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {brand.verified ? 'Verified' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {!brand.verified && (
                        <>
                          <button
                            onClick={() => handleVerify(brand.id)}
                            className="text-green-600 hover:text-green-800 text-sm"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(brand.id)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button className="text-gray-600 hover:text-gray-800 text-sm">
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
