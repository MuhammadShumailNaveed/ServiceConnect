export type ProviderSort =
  | 'recommended'
  | 'rating'
  | 'distance'
  | 'price_low'
  | 'price_high';

export interface ProviderFilters {
  categoryId?: string;
  radius?: number;
  minRating?: number;
  maxPrice?: number;
  availableOnly?: boolean;
}

export interface ProviderSearchState {
  search: string;
  filters: ProviderFilters;
  sort: ProviderSort;
  page: number;
  limit: number;
}

export interface ProviderService {
  id: string;
  name: string;
  description?: string;
  price: number;
  priceUnit?: string;
  durationMinutes?: number;
  image?: string;
}

export interface ProviderReview {
  id: string;
  customerName: string;
  customerImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ProviderAvailability {
  day: string;
  isAvailable: boolean;
  startTime?: string;
  endTime?: string;
}

export interface ProviderDetails {
  id: string;
  name: string;
  image?: string;
  category?: string;
  description?: string;

  verified?: boolean;

  rating?: number;
  reviewCount?: number;
  completedJobs?: number;

  hourlyRate?: number;

  distance?: number;
  location?: string;

  services: ProviderService[];

  reviews: ProviderReview[];

  availability: ProviderAvailability[];
}