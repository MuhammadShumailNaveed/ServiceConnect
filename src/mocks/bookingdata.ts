import {
  BookingService,
  BookingTimeSlot,
} from '../types/bookings';

export const mockBookingServices: BookingService[] = [
  {
    id: 'service_1',
    name: 'Standard Service',
    description:
      'Professional standard service for your requirements.',
    price: 50,
    priceUnit: 'per service',
    durationMinutes: 60,
  },

  {
    id: 'service_2',
    name: 'Premium Service',
    description:
      'Premium service with additional attention and priority.',
    price: 85,
    priceUnit: 'per service',
    durationMinutes: 90,
  },

  {
    id: 'service_3',
    name: 'Complete Service',
    description:
      'Full-service package for complex requirements.',
    price: 120,
    priceUnit: 'per service',
    durationMinutes: 120,
  },
];

export const mockTimeSlots: BookingTimeSlot[] = [
  {
    id: '09:00',
    time: '09:00 AM',
    available: true,
  },

  {
    id: '10:00',
    time: '10:00 AM',
    available: true,
  },

  {
    id: '11:00',
    time: '11:00 AM',
    available: false,
  },

  {
    id: '12:00',
    time: '12:00 PM',
    available: true,
  },

  {
    id: '01:00',
    time: '01:00 PM',
    available: true,
  },

  {
    id: '02:00',
    time: '02:00 PM',
    available: false,
  },

  {
    id: '03:00',
    time: '03:00 PM',
    available: true,
  },

  {
    id: '04:00',
    time: '04:00 PM',
    available: true,
  },

  {
    id: '05:00',
    time: '05:00 PM',
    available: true,
  },
];