export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'rejected';


export interface BookingProvider {
  id: string;

  name: string;

  rating: number;

  reviewCount: number;
}


export interface BookingService {

  /*
   * Provider service record ID.
   */

  id: string;

  /*
   * Required by:
   *
   * POST /api/v1/bookings
   */

  serviceCategoryId: string;

  name: string;

  description: string;

  price: number;

  priceUnit: string;

  durationMinutes: number;
}


export interface BookingLocation {
  addressId: number;
  address: string;
  city: string;
}


export interface BookingStatusHistory {
  id: string;

  status: BookingStatus;

  label: string;

  description?: string;

  timestamp: string;
}


export interface BookingAttachment {
  id: string;

  name?: string;

  fileName?: string;

  url?: string;

  uri?: string;

  type?: string;

  fileSize?: number;
}


export interface BookingMessage {
  id: string;

  senderName: string;

  message: string;

  timestamp: string;

  isRead: boolean;
}


export interface BookingTimeSlot {
  id: string;

  time: string;

  available: boolean;
}


export interface BookingDetails {
  id: string;

  provider: BookingProvider;

  service: BookingService;

  location: BookingLocation;

  date: string;

  time: string;

  status: BookingStatus;

  amount: number;

  notes?: string;

  statusHistory: BookingStatusHistory[];

  attachments: BookingAttachment[];

  messages: BookingMessage[];

  createdAt: string;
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

  bookingStatus?: BookingStatus;

  problemDescription: string;

  additionalInstructions: string;

  attachments: BookingAttachment[];
}