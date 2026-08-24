import {
  tokenStorage,
} from './token';

import {
  authApi,
} from './authApi';

import type {
  User,
} from '../types/auth';


export const sessionService = {

  async restoreSession() {

    const tokens =
      await tokenStorage.getTokens();


    if (
      !tokens?.accessToken
    ) {
      return null;
    }


    try {


      const currentUser:
        User =
        await authApi.me();


      return {

        user:
          currentUser,

        accessToken:
          tokens.accessToken,
      };

    } catch (error) {

      console.log(
        '[SESSION] Failed to restore session:',
        error,
      );


      await tokenStorage.clearTokens();


      return null;
    }
  },
};