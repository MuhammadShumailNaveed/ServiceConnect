import {
  AuthResponse,
  User,
} from '../types/auth';

import {
  LoginPayload,
  RegisterPayload,
  authApi,
} from './authApi';

export const authRepository = {

  async login(
    payload:
      LoginPayload,
  ): Promise<AuthResponse> {

    return authApi.login(
      payload,
    );
  },

  async register(
    payload:
      RegisterPayload,
  ): Promise<void> {

    await authApi.register(
      payload,
    );
  },

  async me():
    Promise<User> {

    return authApi.me();
  },

  async refresh(
    refreshToken:
      string,
  ) {

    return authApi.refresh(
      refreshToken,
    );
  },

  async logout():
    Promise<void> {

    await authApi.logout();
  },

  async forgotPassword(
    email:
      string,
  ) {

    return authApi.forgotPassword(
      email,
    );
  },

  async resetPassword(
    token:
      string,

    password:
      string,

    passwordConfirmation:
      string,
  ) {

    return authApi.resetPassword(
      token,

      password,

      passwordConfirmation,
    );
  },
};