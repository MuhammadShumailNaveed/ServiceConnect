/**
 * Central navigation types.
 *
 * IMPORTANT:
 * Keep navigation types here instead of defining
 * RootStackParamList/AppStackParamList separately
 * inside different navigators.
 */

export type AppTabParamList = {
  Home: undefined;
  Search: undefined;
  Bookings: undefined;
  Notifications: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;

  ProviderSearch:
    | {
        categoryId?: string;
        categoryName?: string;
      }
    | undefined;

  ProviderDetails: {
    providerId: string;
  };

  SelectService: {
    providerId: string;
    providerName?: string;
    serviceId?: string;
  };
Notifications: undefined;
  SelectDateTime: undefined;

  ServiceLocation: undefined;

  ProblemDetails: undefined;

  BookingSummary: undefined;

  BookingSuccess: undefined;

  BookingDetails: {
    bookingId: string;
  };

  AddressList:
    | {
        returnTo?: 'ServiceLocation';
      }
    | undefined;

  AddAddress:
    | {
        addressId?: string;
      }
    | undefined;
    Messages: {
  bookingId: string;
};
ReviewBooking: {
  bookingId: string;
};
};

/**
 * Compatibility alias.
 *
 * Some existing screens import RootStackParamList.
 * We keep it as an alias so those screens continue
 * to work without creating another navigation type.
 */
export type RootStackParamList =
  AppStackParamList;