export type ProviderSort =
  | 'recommended'
  | 'rating'
  | 'distance'
  | 'price_low'
  | 'price_high';


export interface ProviderFilters {
  categoryId?: string;

  city?: string;

  radius?: number;

  minRating?: number;

  minPrice?: number;

  maxPrice?: number;

  availabilityDate?: string;

  availableOnly?: boolean;
}


export interface ProviderSearchParams
  extends ProviderFilters {

  search?: string;

  sort?: ProviderSort;

  page?: number;

  limit?: number;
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

  providerProfileId?: string;

  serviceCategoryId?: string;

  active?: boolean;
}


/*

* PROVIDER REVIEW
 * The backend currently returns customerId,
 * not customer name.
 * Therefore customerName is optional.
 */

export interface ProviderReview {
  id: string;

  customerName?: string;

  customerId?: string;

  customerImage?: string;

  providerId?: string;

  bookingId?: string;

  rating: number;

  comment: string;

  createdAt: string;

  updatedAt?: string;
}


/*
 * ======================================================
 * PROVIDER AVAILABILITY
 * ======================================================
 */

export interface ProviderAvailability {
  day: string;

  dayOfWeek?: number;

  isAvailable: boolean;

  startTime?: string;

  endTime?: string;

  id?: string;

  providerProfileId?: string;

  active?: boolean;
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

  experience?: number;

  completedJobs?: number;

  hourlyRate?: number;

  distance?: number;

  location?: string;

  services: ProviderService[];

  reviews: ProviderReview[];

  availability: ProviderAvailability[];
}



export interface Provider {
  id: string;

  firstName?: string;

  lastName?: string;

  name?: string;

  email?: string;

  phone?: string;

  city?: string;

  address?: string;

  description?: string;

  bio?: string;

  rating?: number;

  reviewCount?: number;

  experience?: number;

  hourlyRate?: number;

  minPrice?: number;

  maxPrice?: number;

  image?: string;

  avatar?: string;

  categoryId?: string;

  categoryName?: string;

  isAvailable?: boolean;
}