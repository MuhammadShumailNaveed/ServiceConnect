import { AuthResponse } from '../types/auth';

export const mockLoginResponse: AuthResponse = {
  user: {
    id: 'user-001',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phoneNumber: '+1234567890',
    role: 'customer',
    status: 'active',
  },

  tokens: {
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
  },
};