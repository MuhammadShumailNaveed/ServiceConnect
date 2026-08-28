import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import type {
  BookingLocation,
  BookingService,
  BookingState,
  BookingStatus,
} from '../types/bookings';


const initialState: BookingState = {
  providerId: '',

  providerName:
    undefined,

  service:
    undefined,

  date:
    undefined,

  time:
    undefined,

  location:
    undefined,

  notes:
    '',

  subtotal:
    0,

  serviceFee:
    0,

  total:
    0,

  bookingId:
    undefined,

  bookingStatus:
    undefined,

  problemDescription:
    '',

  additionalInstructions:
    '',

  attachments:
    [],
};


const bookingSlice =
  createSlice({
    name:
      'booking',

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

        state.notes =
          '';

        state.subtotal =
          0;

        state.serviceFee =
          0;

        state.total =
          0;

        state.bookingId =
          undefined;

        state.bookingStatus =
          undefined;

        state.problemDescription =
          '';

        state.additionalInstructions =
          '';

        state.attachments =
          [];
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
          Number(
            action.payload.price || 0,
          );

        state.serviceFee =
          Number(
            (
              state.subtotal *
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
    addressId: number;
    addressLine: string;
    city: string;
  }>,
) => {

  state.location = {
    addressId:
      action.payload.addressId,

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


      setProblemDescription: (
        state,
        action: PayloadAction<string>,
      ) => {

        state.problemDescription =
          action.payload;
      },


      setAdditionalInstructions: (
        state,
        action: PayloadAction<string>,
      ) => {

        state.additionalInstructions =
          action.payload;
      },


      addAttachment: (
        state,
        action: PayloadAction<{
          id: string;
          uri: string;
          fileName?: string;
        }>,
      ) => {

        state.attachments.push(
          action.payload,
        );
      },


      removeAttachment: (
        state,
        action: PayloadAction<string>,
      ) => {

        state.attachments =
          state.attachments.filter(
            attachment =>
              attachment.id !==
              action.payload,
          );
      },


      setBookingId: (
        state,
        action: PayloadAction<string>,
      ) => {

        state.bookingId =
          action.payload;
      },


      setBookingStatus: (
        state,
        action: PayloadAction<BookingStatus>,
      ) => {

        state.bookingStatus =
          action.payload;
      },


      clearBooking: state => {

        state.providerId =
          '';

        state.providerName =
          undefined;

        state.service =
          undefined;

        state.date =
          undefined;

        state.time =
          undefined;

        state.location =
          undefined;

        state.notes =
          '';

        state.subtotal =
          0;

        state.serviceFee =
          0;

        state.total =
          0;

        state.bookingId =
          undefined;

        state.bookingStatus =
          undefined;

        state.problemDescription =
          '';

        state.additionalInstructions =
          '';

        state.attachments =
          [];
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
  setProblemDescription,
  setAdditionalInstructions,
  addAttachment,
  removeAttachment,
  setBookingId,
  setBookingStatus,
  clearBooking,
} =
  bookingSlice.actions;


export default bookingSlice.reducer;