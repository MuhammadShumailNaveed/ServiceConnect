import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';

import { baseApi } from '../api/baseApi';

import bookingReducer from '../store/bookingSlice';

import addressReducer
  from './addressSlice'
export const store = configureStore({
  reducer: {
    // Authentication state
    auth: authReducer,

    // RTK Query API state
    [baseApi.reducerPath]: baseApi.reducer,

    // Booking state
    booking: bookingReducer,
      addresses:
        addressReducer
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      baseApi.middleware,
    ),
});

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch = typeof store.dispatch;