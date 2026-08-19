import type {
  BookingDetails,
  BookingService,
  BookingTimeSlot,
} from '../types/bookings';

/**
 * Services currently available in the mock booking flow.
 */
export const mockBookingServices: BookingService[] = [
  {
    id: 'service_1',
    name: 'Standard Plumbing',
    description:
      'Professional plumbing service.',
    price: 80,
    priceUnit: 'per service',
    durationMinutes: 60,
  },

  {
    id: 'service_2',
    name: 'Premium Electrical Service',
    description:
      'Professional electrical inspection and repair.',
    price: 120,
    priceUnit: 'per service',
    durationMinutes: 90,
  },

  {
    id: 'service_3',
    name: 'Complete Home Cleaning',
    description:
      'Complete professional home cleaning.',
    price: 120,
    priceUnit: 'per service',
    durationMinutes: 120,
  },

  {
    id: 'service_4',
    name: 'Furniture Assembly',
    description:
      'Professional furniture assembly service.',
    price: 65,
    priceUnit: 'per service',
    durationMinutes: 60,
  },

  {
    id: 'service_5',
    name: 'Air Conditioner Repair',
    description:
      'AC diagnosis and repair.',
    price: 90,
    priceUnit: 'per service',
    durationMinutes: 90,
  },
];

/**
 * Time slots used by SelectDateTimeScreen.
 */
export const mockTimeSlots: BookingTimeSlot[] = [
  {
    id: 'slot_09',
    time: '09:00 AM',
    available: true,
  },

  {
    id: 'slot_10',
    time: '10:00 AM',
    available: true,
  },

  {
    id: 'slot_11',
    time: '11:00 AM',
    available: true,
  },

  {
    id: 'slot_12',
    time: '12:00 PM',
    available: true,
  },

  {
    id: 'slot_13',
    time: '01:00 PM',
    available: true,
  },

  {
    id: 'slot_14',
    time: '02:00 PM',
    available: true,
  },

  {
    id: 'slot_15',
    time: '03:00 PM',
    available: true,
  },

  {
    id: 'slot_16',
    time: '04:00 PM',
    available: true,
  },

  {
    id: 'slot_17',
    time: '05:00 PM',
    available: true,
  },
];

/**
 * Mock booking records.
 */
export const mockBookings: BookingDetails[] = [
  {
    id: 'BOOK-1001',

    provider: {
      id: 'provider_1',
      name: 'John Smith',
      rating: 4.8,
      reviewCount: 124,
    },

    service: {
      id: 'service_1',
      name: 'Standard Plumbing',
      description:
        'Professional plumbing service.',
      price: 80,
      priceUnit: 'per service',
      durationMinutes: 60,
    },

    location: {
      address: '25 Main Street',
      city: 'Frankfurt',
    },

    date: '25 Aug 2026',
    time: '10:00 AM',

    status: 'confirmed',

    amount: 84,

    notes:
      'Kitchen sink is leaking and needs inspection.',

    statusHistory: [
      {
        id: 'history_1',
        status: 'pending',
        label: 'Booking Requested',
        description:
          'Your booking request was submitted.',
        timestamp:
          '24 Aug 2026 • 08:30 AM',
      },

      {
        id: 'history_2',
        status: 'accepted',
        label: 'Booking Accepted',
        description:
          'The provider accepted your request.',
        timestamp:
          '24 Aug 2026 • 09:10 AM',
      },

      {
        id: 'history_3',
        status: 'confirmed',
        label: 'Booking Confirmed',
        description:
          'Your booking has been confirmed.',
        timestamp:
          '24 Aug 2026 • 09:25 AM',
      },
    ],

    attachments: [],

    messages: [
      {
        id: 'message_1',
        senderName: 'John Smith',
        message:
          'Hello, I will arrive around 10 AM.',
        timestamp:
          '24 Aug 2026 • 09:40 AM',
        isRead: true,
      },
    ],

    createdAt:
      '24 Aug 2026 • 08:30 AM',
  },

  {
    id: 'BOOK-1002',

    provider: {
      id: 'provider_2',
      name: 'Michael Wilson',
      rating: 4.7,
      reviewCount: 98,
    },

    service: {
      id: 'service_2',
      name: 'Premium Electrical Service',
      description:
        'Professional electrical inspection and repair.',
      price: 120,
      priceUnit: 'per service',
      durationMinutes: 90,
    },

    location: {
      address: '18 Riverside Road',
      city: 'Frankfurt',
    },

    date: '23 Aug 2026',
    time: '02:00 PM',

    status: 'in_progress',

    amount: 126,

    notes:
      'Please check the electrical panel.',

    statusHistory: [
      {
        id: 'history_4',
        status: 'pending',
        label: 'Booking Requested',
        timestamp:
          '22 Aug 2026 • 10:00 AM',
      },

      {
        id: 'history_5',
        status: 'accepted',
        label: 'Booking Accepted',
        timestamp:
          '22 Aug 2026 • 10:30 AM',
      },

      {
        id: 'history_6',
        status: 'confirmed',
        label: 'Booking Confirmed',
        timestamp:
          '22 Aug 2026 • 11:00 AM',
      },

      {
        id: 'history_7',
        status: 'in_progress',
        label: 'Service In Progress',
        description:
          'The provider has started working.',
        timestamp:
          '23 Aug 2026 • 02:10 PM',
      },
    ],

    attachments: [
      {
        id: 'attachment_1',
        name: 'electrical-panel.jpg',
        url: '',
        type: 'image/jpeg',
      },
    ],

    messages: [
      {
        id: 'message_2',
        senderName: 'Michael Wilson',
        message:
          'I have started inspecting the panel.',
        timestamp:
          '23 Aug 2026 • 02:15 PM',
        isRead: false,
      },
    ],

    createdAt:
      '22 Aug 2026 • 10:00 AM',
  },

  {
    id: 'BOOK-1003',

    provider: {
      id: 'provider_3',
      name: 'David Miller',
      rating: 4.9,
      reviewCount: 215,
    },

    service: {
      id: 'service_3',
      name: 'Complete Home Cleaning',
      description:
        'Complete professional home cleaning.',
      price: 120,
      priceUnit: 'per service',
      durationMinutes: 120,
    },

    location: {
      address: '42 Garden Street',
      city: 'Frankfurt',
    },

    date: '18 Aug 2026',
    time: '09:00 AM',

    status: 'completed',

    amount: 126,

    notes:
      'Two bedroom apartment.',

    statusHistory: [
      {
        id: 'history_8',
        status: 'pending',
        label: 'Booking Requested',
        timestamp:
          '17 Aug 2026 • 08:00 AM',
      },

      {
        id: 'history_9',
        status: 'accepted',
        label: 'Booking Accepted',
        timestamp:
          '17 Aug 2026 • 08:15 AM',
      },

      {
        id: 'history_10',
        status: 'confirmed',
        label: 'Booking Confirmed',
        timestamp:
          '17 Aug 2026 • 08:30 AM',
      },

      {
        id: 'history_11',
        status: 'in_progress',
        label: 'Service In Progress',
        timestamp:
          '18 Aug 2026 • 09:05 AM',
      },

      {
        id: 'history_12',
        status: 'completed',
        label: 'Service Completed',
        description:
          'The service was successfully completed.',
        timestamp:
          '18 Aug 2026 • 11:00 AM',
      },
    ],

    attachments: [],

    messages: [],

    createdAt:
      '17 Aug 2026 • 08:00 AM',
  },

  {
    id: 'BOOK-1004',

    provider: {
      id: 'provider_4',
      name: 'Robert Taylor',
      rating: 4.5,
      reviewCount: 76,
    },

    service: {
      id: 'service_4',
      name: 'Furniture Assembly',
      description:
        'Professional furniture assembly service.',
      price: 65,
      priceUnit: 'per service',
      durationMinutes: 60,
    },

    location: {
      address: '10 Central Avenue',
      city: 'Frankfurt',
    },

    date: '15 Aug 2026',
    time: '03:00 PM',

    status: 'cancelled',

    amount: 68.25,

    notes:
      'Assembly of a large wardrobe.',

    statusHistory: [
      {
        id: 'history_13',
        status: 'pending',
        label: 'Booking Requested',
        timestamp:
          '14 Aug 2026 • 01:00 PM',
      },

      {
        id: 'history_14',
        status: 'cancelled',
        label: 'Booking Cancelled',
        description:
          'The booking was cancelled.',
        timestamp:
          '14 Aug 2026 • 04:00 PM',
      },
    ],

    attachments: [],

    messages: [],

    createdAt:
      '14 Aug 2026 • 01:00 PM',
  },

  {
    id: 'BOOK-1005',

    provider: {
      id: 'provider_5',
      name: 'James Anderson',
      rating: 4.4,
      reviewCount: 61,
    },

    service: {
      id: 'service_5',
      name: 'Air Conditioner Repair',
      description:
        'AC diagnosis and repair.',
      price: 90,
      priceUnit: 'per service',
      durationMinutes: 90,
    },

    location: {
      address: '8 Lake View Road',
      city: 'Frankfurt',
    },

    date: '12 Aug 2026',
    time: '01:00 PM',

    status: 'rejected',

    amount: 94.5,

    notes:
      'AC is not cooling properly.',

    statusHistory: [
      {
        id: 'history_15',
        status: 'pending',
        label: 'Booking Requested',
        timestamp:
          '11 Aug 2026 • 01:00 PM',
      },

      {
        id: 'history_16',
        status: 'rejected',
        label: 'Booking Rejected',
        description:
          'The provider could not accept this request.',
        timestamp:
          '11 Aug 2026 • 02:00 PM',
      },
    ],

    attachments: [],

    messages: [],

    createdAt:
      '11 Aug 2026 • 01:00 PM',
  },
];