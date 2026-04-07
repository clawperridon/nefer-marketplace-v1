// Mock database for NEFER - In production, replace with Supabase
import { Brand, Product, User, UserProfile, Post, Subscription, AnalyticsEvent } from '@/types';

// Mock Users
export const users: User[] = [
  { id: '1', email: 'admin@nefer.nl', role: 'admin', created_at: '2024-01-01' },
  { id: '2', email: 'customer@nefer.nl', role: 'customer', created_at: '2024-01-15' },
  { id: '3', email: 'brand@nefer.nl', role: 'brand', created_at: '2024-02-01' },
];

// Mock User Profiles
export const userProfiles: UserProfile[] = [
  { user_id: '1', name: 'Admin', avatar_url: null, role: 'admin' },
  { user_id: '2', name: 'Customer', avatar_url: null, role: 'customer' },
  { user_id: '3', name: 'Brand Owner', avatar_url: null, role: 'brand' },
];

// Mock Brands
export const brands: Brand[] = [
  {
    id: '1',
    owner_id: '3',
    name: 'MAISON NOIR',
    slug: 'maison-noir',
    description: 'Minimalist luxury fashion for the modern individual. Founded in Paris, crafted with intention.',
    logo_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200',
    banner_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200',
    verified: true,
    created_at: '2024-02-01',
  },
  {
    id: '2',
    owner_id: '4',
    name: 'ATELIER TERRA',
    slug: 'atelier-terra',
    description: 'Sustainable earth-toned fashion. Natural materials, timeless designs.',
    logo_url: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=200',
    banner_url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200',
    verified: true,
    created_at: '2024-02-15',
  },
  {
    id: '3',
    owner_id: '5',
    name: 'VELVET ECHO',
    slug: 'velvet-echo',
    description: 'Bold prints and vibrant colors. Fashion that speaks volumes.',
    logo_url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200',
    banner_url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200',
    verified: false,
    created_at: '2024-03-01',
  },
  {
    id: '4',
    owner_id: '6',
    name: 'AURORA STUDIO',
    slug: 'aurora-studio',
    description: 'Contemporary streetwear meets high fashion. Urban elegance redefined.',
    logo_url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=200',
    banner_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
    verified: true,
    created_at: '2024-03-10',
  },
];

// Mock Products (including some pending for admin approval)
export const products: Product[] = [
  {
    id: '1',
    brand_id: '1',
    title: 'Signature Oversized Blazer',
    description: 'Crafted from premium Italian wool, this oversized blazer features a relaxed silhouette with modern proportions. Perfect for layering.',
    price: 485,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800',
    ],
    status: 'approved',
    category: 'Outerwear',
    created_at: '2024-03-01',
  },
  {
    id: '2',
    brand_id: '1',
    title: 'Silk Midi Dress',
    description: 'Flowing silk midi dress with subtle draping. A timeless piece for any occasion.',
    price: 395,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    ],
    status: 'approved',
    category: 'Dresses',
    created_at: '2024-03-05',
  },
  {
    id: '3',
    brand_id: '2',
    title: 'Organic Cotton Oversized Tee',
    description: '100% organic cotton t-shirt with a relaxed fit. Sustainably sourced and ethically made.',
    price: 89,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    ],
    status: 'approved',
    category: 'Tops',
    created_at: '2024-03-10',
  },
  {
    id: '4',
    brand_id: '2',
    title: 'Linen Wide-Leg Trousers',
    description: 'Breathable linen trousers with a high waist and wide leg. Perfect for summer.',
    price: 195,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
    ],
    status: 'approved',
    category: 'Bottoms',
    created_at: '2024-03-12',
  },
  {
    id: '5',
    brand_id: '3',
    title: 'Abstract Print Shirt',
    description: 'Bold abstract print on premium cotton. Make a statement.',
    price: 145,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
    ],
    status: 'approved',
    category: 'Tops',
    created_at: '2024-03-15',
  },
  {
    id: '6',
    brand_id: '3',
    title: 'Velvet Blazer',
    description: 'Luxurious velvet blazer with satin lining. For those who dare.',
    price: 395,
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    ],
    status: 'approved',
    category: 'Outerwear',
    created_at: '2024-03-18',
  },
  {
    id: '7',
    brand_id: '4',
    title: 'Streetwear Hoodie',
    description: 'Premium cotton hoodie with embroidered logo. Comfort meets style.',
    price: 165,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
    ],
    status: 'approved',
    category: 'Tops',
    created_at: '2024-03-20',
  },
  {
    id: '8',
    brand_id: '4',
    title: 'Cargo Pants',
    description: 'Utility-inspired cargo pants with multiple pockets. Urban functionality.',
    price: 225,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    status: 'approved',
    category: 'Bottoms',
    created_at: '2024-03-22',
  },
  // Pending products for admin approval
  {
    id: '9',
    brand_id: '1',
    title: 'Cashmere Sweater',
    description: 'Luxurious cashmere sweater in classic grey. Perfect for layering.',
    price: 295,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800',
    ],
    status: 'pending',
    category: 'Tops',
    created_at: '2024-03-25',
  },
  {
    id: '10',
    brand_id: '2',
    title: 'Hemp Summer Shorts',
    description: 'Sustainable hemp shorts with a relaxed fit. Perfect for summer days.',
    price: 95,
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800',
    ],
    status: 'pending',
    category: 'Bottoms',
    created_at: '2024-03-26',
  },
  {
    id: '11',
    brand_id: '3',
    title: 'Sequin Evening Top',
    description: 'Stunning sequin top for evening events. Shine bright.',
    price: 175,
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800',
    ],
    status: 'pending',
    category: 'Tops',
    created_at: '2024-03-27',
  },
];

// Mock Subscriptions
export const subscriptions: Subscription[] = [
  { id: '1', brand_id: '1', tier: 'pro', status: 'active', current_period_end: '2025-03-01' },
  { id: '2', brand_id: '2', tier: 'growth', status: 'active', current_period_end: '2025-02-15' },
  { id: '3', brand_id: '3', tier: 'free', status: 'active', current_period_end: '2025-03-01' },
  { id: '4', brand_id: '4', tier: 'starter', status: 'active', current_period_end: '2025-02-10' },
];

// Mock Posts
export const posts: Post[] = [
  {
    id: '1',
    user_id: '3',
    brand_id: '1',
    content: 'New collection dropping next week. Stay tuned for the reveal.',
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    created_at: '2024-03-15',
  },
  {
    id: '2',
    user_id: '4',
    brand_id: '2',
    content: 'Sustainability is at the heart of everything we do. 🌿',
    image_url: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800',
    created_at: '2024-03-12',
  },
  {
    id: '3',
    user_id: '5',
    brand_id: '3',
    content: 'Bold colors for bold personalities. Our new line is here.',
    image_url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800',
    created_at: '2024-03-10',
  },
];

// Mock Analytics
export const analytics: AnalyticsEvent[] = [
  { id: '1', event_type: 'view', product_id: '1', brand_id: '1', metadata: {}, created_at: '2024-03-15' },
  { id: '2', event_type: 'view', product_id: '2', brand_id: '1', metadata: {}, created_at: '2024-03-14' },
  { id: '3', event_type: 'purchase', product_id: '3', brand_id: '2', metadata: { amount: 89 }, created_at: '2024-03-13' },
];

// Helper functions
export function getBrandById(id: string): Brand | undefined {
  return brands.find(b => b.id === id);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find(b => b.slug === slug);
}

export function getProductsByBrand(brandId: string): Product[] {
  return products.filter(p => p.brand_id === brandId && p.status === 'approved');
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getApprovedProducts(): Product[] {
  return products.filter(p => p.status === 'approved');
}

export function getPendingProducts(): Product[] {
  return products.filter(p => p.status === 'pending');
}

export function approveProduct(id: string): boolean {
  const product = products.find(p => p.id === id);
  if (product) {
    product.status = 'approved';
    return true;
  }
  return false;
}

export function rejectProduct(id: string): boolean {
  const product = products.find(p => p.id === id);
  if (product) {
    product.status = 'rejected';
    return true;
  }
  return false;
}

export function getPostsByBrand(brandId: string): Post[] {
  return posts.filter(p => p.brand_id === brandId);
}

export function getSubscriptionByBrand(brandId: string): Subscription | undefined {
  return subscriptions.find(s => s.brand_id === brandId);
}
