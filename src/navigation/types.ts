/**
 * Central navigation types.
 *
 * Keep navigation types here instead of defining
 * separate parameter lists inside individual navigators.
 */

// ======================================================
// BOTTOM TAB NAVIGATION
// ======================================================

export type AppTabParamList = {
  Home: undefined;

  Search: undefined;

  Bookings: undefined;

  Notifications: undefined;

  Profile: undefined;
};


// ======================================================
// AUTHENTICATED APPLICATION STACK
// ======================================================

export type AppStackParamList = {
  // ----------------------------------------------------
  // MAIN APPLICATION
  // ----------------------------------------------------

  MainTabs: undefined;


  // ----------------------------------------------------
  // PROVIDERS
  // ----------------------------------------------------

  ProviderSearch:
    | {
        categoryId?: string;
        categoryName?: string;
      }
    | undefined;

  ProviderDetails: {
    providerId: string;
  };


  // ----------------------------------------------------
  // BOOKING FLOW
  // ----------------------------------------------------

  SelectService: {
    providerId: string;
    providerName?: string;
    serviceId?: string;
  };

  SelectDateTime: undefined;

  ServiceLocation: undefined;

  ProblemDetails: undefined;

  BookingSummary: undefined;

  BookingSuccess: undefined;


  // ----------------------------------------------------
  // BOOKINGS
  // ----------------------------------------------------

  BookingDetails: {
    bookingId: string;
  };

  ReviewBooking: {
    bookingId: string;
  };


  // ----------------------------------------------------
  // MESSAGES
  // ----------------------------------------------------

  Messages: {
    bookingId: string;
  };


  // ----------------------------------------------------
  // ADDRESSES
  // ----------------------------------------------------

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


  // ----------------------------------------------------
  // PROFILE
  // ----------------------------------------------------

  EditProfile: undefined;
};


// ======================================================
// COMPATIBILITY ALIAS
// ======================================================
//
// Some existing screens still import RootStackParamList
// from RootNavigator.
//
// Keep this alias temporarily so those screens continue
// to work without breaking the project.
//
// Later, we can migrate those imports to AppStackParamList.
//

export type RootStackParamList =
  AppStackParamList;