import {
  apiClient,
} from '../api/client';

import {
  RecentBooking,
  RecommendedProvider,
  ServiceCategory,
} from '../types/home';



const extractArray = (
  payload: any,
  keys: string[] = [],
): any[] => {

  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  for (const key of keys) {
    if (Array.isArray(payload?.[key])) {
      return payload[key];
    }
  }

  return [];
};

//service category mapper function
const mapCategory = (
  category: any,
): ServiceCategory => {

  const name =
    category?.name ??
    'Service';


  const getIcon = (): string => {

    if (
      category?.icon
    ) {
      return String(
        category.icon,
      );
    }

    const value =
      name.toLowerCase();

    if (
      value.includes('plumb')
    ) {
      return '🔧';
    }

    if (
      value.includes('electric')
    ) {
      return '⚡';
    }

    if (
      value.includes('clean')
    ) {
      return '✨';
    }

    if (
      value.includes('hvac') ||
      value.includes('air') ||
      value.includes('ac')
    ) {
      return '❄️';
    }

    if (
      value.includes('paint')
    ) {
      return '🎨';
    }

    if (
      value.includes('carpent')
    ) {
      return '🪚';
    }

    if (
      value.includes('garden')
    ) {
      return '🌱';
    }

    if (
      value.includes('repair')
    ) {
      return '🛠️';
    }

    return '🔧';
  };


  return {
    id: String(
      category?.id ?? '',
    ),

    name,

    icon: getIcon(),

    color:
      category?.color ??
      '#E8F0FE',
  };
};
//Provider mapper function

const mapProvider = (
  provider: any,
): RecommendedProvider => {

  return {
    id: String(
      provider?.id,
    ),

    name:
      provider?.business_name ??
      provider?.businessName ??
      provider?.name ??
      'Service Provider',

    category:
      provider?.service_category?.name ??
      provider?.serviceCategory?.name ??
      'Service Provider',

    rating: Number(
      provider?.average_rating ??
      provider?.averageRating ??
      0,
    ),

    reviewCount: Number(
      provider?.total_reviews ??
      provider?.totalReviews ??
      0,
    ),

    hourlyRate: Number(
      provider?.hourly_rate ??
      provider?.hourlyRate ??
      0,
    ),

    image:
      provider?.profile_image_url ??
      provider?.profileImageUrl ??
      '',

    verified:
      (
        provider?.approval_status ??
        provider?.approvalStatus
      ) === 'approved',

    distance: Number(
      provider?.distance ??
      0,
    ),
  };
};


const normalizeBookingStatus = (
  status?: string,
) => {

  const value =
    status?.toLowerCase();

  switch (value) {

    case 'pending':
      return 'pending';

    case 'accepted':
      return 'accepted';

    case 'confirmed':
      return 'confirmed';

    case 'in_progress':
      return 'in_progress';

    case 'completed':
      return 'completed';

    case 'cancelled':
      return 'cancelled';

    case 'rejected':
      return 'rejected';

    default:
      return 'pending';
  }
};



const mapBooking = (
  booking: any,
): RecentBooking => {

  const scheduledAt =
    booking?.scheduled_at ??
    booking?.scheduledAt;

  let date =
    'Scheduled date';

  let time =
    'Scheduled time';

  if (scheduledAt) {

    const parsed =
      new Date(
        scheduledAt,
      );

    if (
      !Number.isNaN(
        parsed.getTime(),
      )
    ) {

      date =
        parsed.toLocaleDateString();

      time =
        parsed.toLocaleTimeString(
          [],
          {
            hour:
              '2-digit',

            minute:
              '2-digit',
          },
        );
    }
  }

  return {

    id: String(
      booking?.id,
    ),

    providerName:
      booking?.provider
        ?.business_name ??
      booking?.provider
        ?.businessName ??
      booking?.provider
        ?.name ??
      'Service Provider',

    serviceName:
      booking?.service_category
        ?.name ??
      booking?.serviceCategory
        ?.name ??
      booking?.service
        ?.name ??
      'Service',

    date,

    time,

    status:
      normalizeBookingStatus(
        booking?.status,
      ),

    amount: Number(
      booking?.estimated_price ??
      booking?.estimatedPrice ??
      booking?.final_price ??
      booking?.finalPrice ??
      0,
    ),

    image:
      booking?.provider
        ?.profile_image_url ??
      booking?.provider
        ?.profileImageUrl ??
      '',
  };
};



export const homeRepository = {

  

  async getCategories():
    Promise<ServiceCategory[]> {

    const response =
      await apiClient.get(
        '/service-categories',
      );

    const rawCategories =
      extractArray(
        response?.data,
        [
          'categories',
          'service_categories',
        ],
      );

    return rawCategories.map(
      mapCategory,
    );
  },

//recommended providers

  async getRecommendedProviders():
    Promise<
      RecommendedProvider[]
    > {

    const response =
      await apiClient.get(
        '/providers',
        {
          params: {
            page: 1,
            per_page: 5,
          },
        },
      );

    const rawProviders =
      extractArray(
        response?.data,
        [
          'providers',
        ],
      );

    return rawProviders.map(
      mapProvider,
    );
  },

//recent bookings
  async getRecentBookings():
    Promise<
      RecentBooking[]
    > {

    const response =
      await apiClient.get(
        '/bookings',
      );

    const rawBookings =
      extractArray(
        response?.data,
        [
          'bookings',
        ],
      );

    return rawBookings
      .slice(0, 5)
      .map(
        mapBooking,
      );
  },
};