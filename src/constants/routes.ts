export const ROUTES = {
  AUTH: {
    LOGIN: 'Login',
    REGISTER: 'Register',
    FORGOT_PASSWORD: 'ForgotPassword',
    RESET_PASSWORD: 'ResetPassword',
  },

  APP: {
    HOME: 'Home',
    SEARCH: 'Search',
    BOOKINGS: 'Bookings',
    NOTIFICATIONS: 'Notifications',
    PROFILE: 'Profile',
  },

  PROVIDER: {
    DETAILS: 'ProviderDetails',
  },

  BOOKING: {
    SELECT_SERVICE: 'SelectService',
    SELECT_ADDRESS: 'SelectAddress',
    DATE_TIME: 'DateTime',
    PROBLEM_DETAILS: 'ProblemDetails',
    UPLOAD_IMAGES: 'UploadImages',
    REVIEW: 'ReviewBooking',
    SUCCESS: 'BookingSuccess',
    DETAILS: 'BookingDetails',
    MESSAGES: 'BookingMessages',
  },

  ADDRESS: {
    LIST: 'Addresses',
    ADD: 'AddAddress',
    EDIT: 'EditAddress',
  },

  REVIEW: {
    CREATE: 'CreateReview',
  },

  PROFILE: {
    EDIT: 'EditProfile',
    SETTINGS: 'Settings',
  },
} as const;