import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import type {
  BookingAttachment,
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

  problemDescription: '',
  additionalInstructions: '',

  attachments: [],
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

        state.service =
          undefined;

        state.date =
          undefined;

        state.time =
          undefined;

        state.location =
          undefined;

        state.notes = '';

        state.subtotal = 0;

        state.serviceFee = 0;

        state.total = 0;

        state.bookingId =
          undefined;

        state.problemDescription =
          '';

        state.additionalInstructions =
          '';

        state.attachments = [];
      },

      setProvider: (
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
      },

      setService: (
        state,
        action: PayloadAction<BookingService>,
      ) => {
        state.service =
          action.payload;

        state.subtotal =
          action.payload.price;

        state.serviceFee =
          Number(
            (
              action.payload.price *
              0.05
            ).toFixed(2),
          );

        state.total =
          Number(
            (
              state.subtotal +
              state.serviceFee
            ).toFixed(2),
          );
      },

      setDate: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.date =
          action.payload;
      },

      setTime: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.time =
          action.payload;
      },

      setDateTime: (
        state,
        action: PayloadAction<{
          date: string;
          time: string;
        }>,
      ) => {
        state.date =
          action.payload.date;

        state.time =
          action.payload.time;
      },

      setLocation: (
        state,
        action: PayloadAction<BookingLocation>,
      ) => {
        state.location =
          action.payload;
      },

      setBookingAddress: (
        state,
        action: PayloadAction<{
          addressId: string;
          addressLine: string;
          city: string;
        }>,
      ) => {
        state.location = {
          address:
            action.payload.addressLine,
          city:
            action.payload.city,
        };
      },

      setNotes: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.notes =
          action.payload;
      },

      setProblemDetails: (
        state,
        action: PayloadAction<{
          problemDescription: string;
          additionalInstructions: string;
        }>,
      ) => {
        state.problemDescription =
          action.payload
            .problemDescription;

        state.additionalInstructions =
          action.payload
            .additionalInstructions;

        state.notes =
          action.payload
            .problemDescription;
      },

      addAttachment: (
        state,
        action: PayloadAction<BookingAttachment>,
      ) => {
        const exists =
          state.attachments.some(
            item =>
              item.id ===
              action.payload.id,
          );

        if (!exists) {
          state.attachments.push(
            action.payload,
          );
        }
      },

      removeAttachment: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.attachments =
          state.attachments.filter(
            item =>
              item.id !==
              action.payload,
          );
      },

      setAttachments: (
        state,
        action: PayloadAction<
          BookingAttachment[]
        >,
      ) => {
        state.attachments =
          action.payload;
      },

      setBookingId: (
        state,
        action: PayloadAction<string>,
      ) => {
        state.bookingId =
          action.payload;
      },

      resetBooking: () => {
        return initialState;
      },
    },
  });

export const {
  initializeBooking,
  setProvider,
  setService,
  setDate,
  setTime,
  setDateTime,
  setLocation,
  setBookingAddress,
  setNotes,
  setProblemDetails,
  addAttachment,
  removeAttachment,
  setAttachments,
  setBookingId,
  resetBooking,
} =
  bookingSlice.actions;

export default bookingSlice.reducer;