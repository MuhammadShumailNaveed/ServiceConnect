import {
  RecentBooking,
  RecommendedProvider,
  ServiceCategory,
} from '../types/home';

export const mockCategories: ServiceCategory[] = [
  {
    id: '1',
    name: 'Plumbing',
    icon: 'water',
    color: '#DBEAFE',
  },
  {
    id: '2',
    name: 'Electrical',
    icon: 'flash',
    color: '#FEF3C7',
  },
  {
    id: '3',
    name: 'Cleaning',
    icon: 'sparkles',
    color: '#DCFCE7',
  },
  {
    id: '4',
    name: 'HVAC',
    icon: 'snow',
    color: '#E0F2FE',
  },
  {
    id: '5',
    name: 'Painting',
    icon: 'color-palette',
    color: '#FCE7F3',
  },
];

export const mockProviders: RecommendedProvider[] = [
  {
    id: 'provider-1',
    name: 'Mike Johnson',
    category: 'Plumbing',
    rating: 4.9,
    reviewCount: 124,
    hourlyRate: 45,
    distance: 1.8,
    image: '',
    verified: true,
  },
  {
    id: 'provider-2',
    name: 'Sarah Williams',
    category: 'Cleaning',
    rating: 4.8,
    reviewCount: 98,
    hourlyRate: 35,
    distance: 2.4,
    image: '',
    verified: true,
  },
  {
    id: 'provider-3',
    name: 'David Brown',
    category: 'Electrical',
    rating: 4.7,
    reviewCount: 76,
    hourlyRate: 50,
    distance: 3.1,
    image: '',
    verified: true,
  },
];

export const mockRecentBookings: RecentBooking[] = [
  {
    id: 'booking-1',
    providerName: 'Mike Johnson',
    serviceName: 'Kitchen Plumbing',
    date: 'Aug 14, 2026',
    time: '10:00 AM',
    status: 'confirmed',
    amount: 90,
    image: '',
  },
  {
    id: 'booking-2',
    providerName: 'Sarah Williams',
    serviceName: 'Home Cleaning',
    date: 'Aug 10, 2026',
    time: '2:00 PM',
    status: 'completed',
    amount: 70,
    image: '',
  },
];