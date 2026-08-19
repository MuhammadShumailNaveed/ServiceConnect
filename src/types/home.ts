export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface RecommendedProvider {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  hourlyRate: number;
  distance: number;
  image: string;
  verified: boolean;
}

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface RecentBooking {
  id: string;
  providerName: string;
  serviceName: string;
  date: string;
  time: string;
  status: BookingStatus;
  amount: number;
  image: string;
}