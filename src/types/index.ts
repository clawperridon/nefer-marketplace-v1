// Database types for NEFER marketplace

export type UserRole = 'admin' | 'brand' | 'customer';
export type SubscriptionTier = 'free' | 'starter' | 'growth' | 'pro' | 'enterprise';
export type ProductStatus = 'pending' | 'approved' | 'rejected';
export type SubscriptionStatus = 'active' | 'canceled' | 'expired';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface UserProfile {
  user_id: string;
  name: string;
  avatar_url: string | null;
  role: UserRole;
}

export interface Brand {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  description: string;
  logo_url: string | null;
  banner_url: string | null;
  verified: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  brand_id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  status: ProductStatus;
  category: string;
  created_at: string;
}

export interface Subscription {
  id: string;
  brand_id: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  current_period_end: string;
}

export interface Post {
  id: string;
  user_id: string;
  brand_id: string | null;
  content: string;
  image_url: string | null;
  created_at: string;
}

export interface AnalyticsEvent {
  id: string;
  event_type: string;
  product_id: string | null;
  brand_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}
