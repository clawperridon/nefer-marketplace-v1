import Link from 'next/link';
import Image from 'next/image';
import { posts, getBrandById } from '@/lib/db';

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl mb-4">Community</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Stay connected with your favorite brands and discover what's new in the fashion world.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Create Post Button */}
        <div className="mb-8">
          <Link
            href="/login"
            className="inline-block bg-accent text-primary px-6 py-2 rounded hover:bg-accent-light transition-colors"
          >
            Share Your Look
          </Link>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => {
            const brand = getBrandById(post.brand_id || '');
            
            return (
              <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-sm">
                {post.image_url && (
                  <div className="relative aspect-[4/3] bg-gray-100">
                    <Image
                      src={post.image_url}
                      alt="Post"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    {brand?.logo_url && (
                      <Image
                        src={brand.logo_url}
                        alt={brand.name}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    )}
                    <span className="font-medium text-sm">{brand?.name || 'Unknown'}</span>
                    <span className="text-gray-400 text-sm">
                      {new Date(post.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-600">{post.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
