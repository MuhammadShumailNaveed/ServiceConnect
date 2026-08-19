import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import {
  BookingLocation,
  BookingService,
  BookingState,
} from '../types/bookings';

const initialState: BookingState = {
  providerId: '',
  providerName: undefined,

  service: undefined,

  date: undefined,
  time: undefined,

  location: undefined,

  notes: '',

  subtotal: 0,
  serviceFee: 0,
  total: 0,

  bookingId: undefined,
};

const calculateTotals = (
  service?: BookingService,
) => {
  if (!service) {
    return {
      subtotal: 0,
      serviceFee: 0,
      total: 0,
    };
  }

  const subtotal = service.price;

  /*
   * Temporary frontend service fee.
   *
   * This will eventually come from
   * the backend contract.
   */

  const serviceFee =
    Math.round(subtotal * 0.05 * 100) /
    100;

  const total =
    subtotal + serviceFee;

  return {
    subtotal,
    serviceFee,
    total,
  };
};

const bookingSlice =
  createSlice({
    name: 'booking',

    initialState,

    reducers: {
      initializeBooking: (
        state,
        action: PayloadAction<{
          providerId: string;
          providerName?: string;
        }>,
      ) => {
        state.providerId =
          action.payload.providerId;

        state.providerName =
          action.payload.providerName;

        state.service = undefined;
        state.date = undefined;
        state.time = undefined;
        state.location = undefined;
        state.notes = '';

        state.subtotal = 0;
        state.serviceFee = 0;
        state.total = 0;

        state.bookingId = undefined;
      },

      setService: (
        state,
        action: PayloadAction<BookingService>,
      ) => {
        state.service =
          action.payload;

        const totals =
          calculateTotals(
            action.payload,
          );

        state.subtotal =
          totals.subtotal;

        state.serviceFee =
          totals.serviceFee;

        state.total =
          totals.total;
      },

      setDate: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.date =
          action.payload;

        /*
         * Reset time whenever
         * date changes.
         */
        state.time = undefined;
      },

      setTime: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.time =
          action.payload;
      },

      setLocation: (
        state,
        action: PayloadAction<BookingLocation>,
      ) => {
        state.location =
          action.payload;
      },

      setNotes: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.notes =
          action.payload;
      },

      setBookingId: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.bookingId =
          action.payload;
      },

      clearBooking: () => {
        return initialState;
      },
    },
  });

export const {
  initializeBooking,
  setService,
  setDate,
  setTime,
  setLocation,
  setNotes,
  setBookingId,
  clearBooking,
} =
  bookingSlice.actions;

export default bookingSlice.reducer;