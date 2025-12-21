
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export type Platform = 'twitter' | 'linkedin' | 'instagram';

// Real Estate Types

export type TransactionType = 'sale' | 'rent' | 'seasonal' | 'investment';
export type PropertyType = 'house' | 'apartment' | 'penthouse' | 'villa' | 'hotel' | 'commercial';

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  condoPrice?: number;
  iptuPrice?: number;
  location: {
    neighborhood: string;
    city: string;
    state: string;
    address?: string;
  };
  type: PropertyType;
  transaction: TransactionType;
  specs: {
    bedrooms: number;
    suites?: number;
    bathrooms: number;
    area: number;
    parkingSpaces: number;
  };
  images: string[];
  videoUrl?: string;
  features: string[];
  featured: boolean;
  furnished?: boolean;
  customBadge?: string;
  isTopOffer?: boolean;

  // New Fields (Major Update)
  ownerName?: string; // Private
  ownerPhone?: string; // Private
  isHighlighted?: boolean; // Homepage Slider
  tags?: string[]; // Features categorization


  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  propertyTitle: string;
  propertyId: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt?: string;
}

export interface FavoriteDetail {
  id: string; // generated ID or composite
  clientName: string;
  clientPhone: string; // used as ID
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  likedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  metaDescription: string;
  content: string;
  coverImage: string;
  tags: string[];

  // Analytics & Scheduling
  status: 'published' | 'draft' | 'scheduled';
  platform?: 'linkedin' | 'instagram' | 'twitter' | 'blog';
  scheduledDate?: string;
  analytics?: {
    views: number;
    impressions: number;
    clicks: number;
  };

  authorName: string;
  publishedAt: string | null;
  createdAt: string;
}

// Admin & Security Types

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'editor';
  status: 'active' | 'pending' | 'blocked';
  avatar?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
}
