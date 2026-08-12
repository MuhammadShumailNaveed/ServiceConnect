import { AuthResponse, User } from '../types/auth';
import {
  LoginPayload,
  RegisterPayload,
} from './authApi';

import { mockLoginResponse } from '../mocks/auth.mock';

import { ENV } from '../config/env';
const USE_MOCK_API = true;
const delay = (ms: number): Promise<void> =>
  new Promise<void>(resolve => {
    setTimeout(() => resolve(), ms);
  });

let mockSessionActive = false;

export const authRepository = {
  async login(
    payload: LoginPayload,
  ): Promise<AuthResponse> {
    if (ENV.USE_MOCK_API) {
      await delay(1000);

      if (
        payload.email !== 'john@example.com' ||
        payload.password !== 'password123'
      ) {
        throw new Error('Invalid email or password');
      }

      mockSessionActive = true;

      return mockLoginResponse;
    }

    throw new Error('Real API not configured');
  },

  async register(
    _payload: RegisterPayload,
  ): Promise<AuthResponse> {
    if (USE_MOCK_API) {
      await delay(1000);

      return mockLoginResponse;
    }

    throw new Error('Real API not configured');
  },

  async me(): Promise<User> {
    if (USE_MOCK_API) {
      await delay(500);

      if (!mockSessionActive) {
        throw new Error('Session expired');
      }

      return mockLoginResponse.user;
    }

    throw new Error('Real API not configured');
  },

  async refresh(_refreshToken: string) {
    if (USE_MOCK_API) {
      await delay(300);

      if (!mockSessionActive) {
        throw new Error('Refresh token invalid');
      }

      return mockLoginResponse.tokens;
    }

    throw new Error('Real API not configured');
  },

  async logout(): Promise<void> {
    if (USE_MOCK_API) {
      await delay(300);

      mockSessionActive = false;

      return;
    }

    throw new Error('Real API not configured');
  },

  async forgotPassword(
    _email: string,
  ): Promise<void> {
    if (USE_MOCK_API) {
      await delay(800);
      return;
    }

    throw new Error('Real API not configured');
  },
};