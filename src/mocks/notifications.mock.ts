export type NotificationType =
  | 'booking_created'
  | 'booking_accepted'
  | 'booking_rejected'
  | 'booking_completed'
  | 'message'
  | 'review'
  | 'general';

export type MockNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  bookingId?: string;
  isRead: boolean;
  createdAt: string;
};

export const mockNotifications: MockNotification[] = [
  {
    id: 'notification-1',
    type: 'booking_accepted',
    title: 'Booking Accepted',
    message:
      'Your service provider has accepted your booking request.',
    bookingId: 'booking-1',
    isRead: false,
    createdAt: '10 min ago',
  },
  {
    id: 'notification-2',
    type: 'message',
    title: 'New Message',
    message:
      'You have received a new message from your service provider.',
    bookingId: 'booking-1',
    isRead: false,
    createdAt: '35 min ago',
  },
  {
    id: 'notification-3',
    type: 'booking_completed',
    title: 'Booking Completed',
    message:
      'Your service booking has been marked as completed.',
    bookingId: 'booking-2',
    isRead: true,
    createdAt: 'Yesterday',
  },
  {
    id: 'notification-4',
    type: 'review',
    title: 'Leave a Review',
    message:
      'How was your experience? Share your feedback about your service provider.',
    bookingId: 'booking-2',
    isRead: true,
    createdAt: 'Yesterday',
  },
  {
    id: 'notification-5',
    type: 'general',
    title: 'Welcome to ServiceConnect',
    message:
      'Your account is ready. Find a service provider and get started.',
    isRead: true,
    createdAt: '2 days ago',
  },
];