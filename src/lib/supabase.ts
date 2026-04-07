// Supabase client configuration for NEFER
// In production, replace with actual Supabase credentials
// For now, we use mock data - the client is set up for easy migration

import { createClient } from '@supabase/supabase-js';

// These would come from environment variables in production
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

// Create the Supabase client
// This will use mock data if credentials aren't configured
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database table types (for when we migrate to real Supabase)
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          role: 'admin' | 'brand' | 'customer';
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          role?: 'admin' | 'brand' | 'customer';
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'admin' | 'brand' | 'customer';
          created_at?: string;
        };
      };
      user_profiles: {
        Row: {
          user_id: string;
          name: string;
          avatar_url: string | null;
          role: 'admin' | 'brand' | 'customer';
        };
        Insert: {
          user_id: string;
          name: string;
          avatar_url?: string | null;
          role: 'admin' | 'brand' | 'customer';
        };
        Update: {
          user_id?: string;
          name?: string;
          avatar_url?: string | null;
          role?: 'admin' | 'brand' | 'customer';
        };
      };
      brands: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          slug: string;
          description: string;
          logo_url: string | null;
          banner_url: string | null;
          verified: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          slug: string;
          description: string;
          logo_url?: string | null;
          banner_url?: string | null;
          verified?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          slug?: string;
          description?: string;
          logo_url?: string | null;
          banner_url?: string | null;
          verified?: boolean;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          brand_id: string;
          title: string;
          description: string;
          price: number;
          images: string[];
          status: 'pending' | 'approved' | 'rejected';
          category: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          title: string;
          description: string;
          price: number;
          images: string[];
          status?: 'pending' | 'approved' | 'rejected';
          category: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          title?: string;
          description?: string;
          price?: number;
          images?: string[];
          status?: 'pending' | 'approved' | 'rejected';
          category?: string;
          created_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          brand_id: string;
          tier: 'free' | 'starter' | 'growth' | 'pro' | 'enterprise';
          status: 'active' | 'canceled' | 'expired';
          current_period_end: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          tier: 'free' | 'starter' | 'growth' | 'pro' | 'enterprise';
          status?: 'active' | 'canceled' | 'expired';
          current_period_end: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          tier?: 'free' | 'starter' | 'growth' | 'pro' | 'enterprise';
          status?: 'active' | 'canceled' | 'expired';
          current_period_end?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          user_id: string;
          brand_id: string | null;
          content: string;
          image_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          brand_id?: string | null;
          content: string;
          image_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          brand_id?: string | null;
          content?: string;
          image_url?: string | null;
          created_at?: string;
        };
      };
      analytics_events: {
        Row: {
          id: string;
          event_type: string;
          product_id: string | null;
          brand_id: string | null;
          metadata: Record<string, unknown>;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_type: string;
          product_id?: string | null;
          brand_id?: string | null;
          metadata?: Record<string, unknown>;
          created_at?: string;
        };
        Update: {
          id?: string;
          event_type?: string;
          product_id?: string | null;
          brand_id?: string | null;
          metadata?: Record<string, unknown>;
          created_at?: string;
        };
      };
    };
  };
}

// Helper to check if Supabase is properly configured
export function isSupabaseConfigured(): boolean {
  return (
    supabaseUrl !== 'https://placeholder.supabase.co' &&
    supabaseAnonKey !== 'placeholder-key'
  );
}
