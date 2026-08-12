import {
  mockCategories,
  mockProviders,
  mockRecentBookings,
} from '../mocks/home.mock';

import {
  RecentBooking,
  RecommendedProvider,
  ServiceCategory,
} from '../types/home';
import { ENV } from '../config/env';
const USE_MOCK_API = true;

const delay = (ms: number): Promise<void> => {
  return new Promise<void>(resolve => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
};
export const homeRepository = {
  async getCategories(): Promise<ServiceCategory[]> {
    if (ENV.USE_MOCK_API) {
      await delay(700);

      return mockCategories;
    }

    throw new Error('Real API not configured');
  },

  async getRecommendedProviders(): Promise<
    RecommendedProvider[]
  > {
    if (USE_MOCK_API) {
      await delay(1000);

      return mockProviders;
    }

    throw new Error('Real API not configured');
  },

  async getRecentBookings(): Promise<
    RecentBooking[]
  > {
    if (USE_MOCK_API) {
      await delay(900);

      return mockRecentBookings;
    }

    throw new Error('Real API not configured');
  },
};