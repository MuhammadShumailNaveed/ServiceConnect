import { apiClient } from '../api/client';

import {
  AuthResponse,
  User,
} from '../types/auth';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  passwordConfirmation: string;
}

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await apiClient.post(
      '/auth/login',
      payload,
    );

    return response.data;
  },

  async register(
    payload: RegisterPayload,
  ): Promise<AuthResponse> {
    const response = await apiClient.post(
      '/auth/register',
      payload,
    );

    return response.data;
  },

  async me(): Promise<User> {
    const response = await apiClient.get('/auth/me');

    return response.data;
  },

  async refresh(refreshToken: string) {
    const response = await apiClient.post(
      '/auth/refresh',
      {
        refreshToken,
      },
    );

    return response.data;
  },

  async logout() {
    await apiClient.delete('/auth/logout');
  },

  async forgotPassword(email: string) {
    await apiClient.post('/auth/forgot_password', {
      email,
    });
  },

  async resetPassword(
    token: string,
    password: string,
    passwordConfirmation: string,
  ) {
    await apiClient.post('/auth/reset_password', {
      token,
      password,
      passwordConfirmation,
    });
  },
};