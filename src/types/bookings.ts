export interface BookingService {
  id: string;
  name: string;
  description?: string;
  price: number;
  priceUnit?: string;
  durationMinutes?: number;
}

export interface BookingTimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface BookingLocation {
  address: string;
  city: string;
  latitude?: number;
  longitude?: number;
}

export interface BookingState {
  providerId: string;
  providerName?: string;

  service?: BookingService;

  date?: string;
  time?: string;

  location?: BookingLocation;

  notes: string;

  subtotal: number;
  serviceFee: number;
  total: number;

  bookingId?: string;
}