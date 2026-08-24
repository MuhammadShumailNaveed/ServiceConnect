import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import {User} from '../types/auth';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isInitializing: true,
};

const authSlice = createSlice({
  name: 'auth',

  initialState,

  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user: User;
        accessToken: string;
      }>,
    ) => {
      state.user = action.payload.user;
      state.accessToken =
        action.payload.accessToken;

      state.isAuthenticated = true;
      state.isInitializing = false;
    },

    setInitializing: (
      state,
      action: PayloadAction<boolean>,
    ) => {
      state.isInitializing =
        action.payload;
    },

    updateUser: (
      state,
      action: PayloadAction<Partial<User>>,
    ) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
        };
      }
    },

    logout: state => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.isInitializing = false;
    },
  },
});

export const {
  setCredentials,
  setInitializing,
  updateUser,
  logout,
} = authSlice.actions;

export default authSlice.reducer;