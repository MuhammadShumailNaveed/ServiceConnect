import axios from 'axios';

import {
  API_CONFIG,
} from '../config/api';

import {
  tokenStorage,
} from '../services/token';

export const apiClient =
  axios.create({
    baseURL:
      API_CONFIG.baseURL,

    timeout:
      API_CONFIG.timeout,

    headers: {
      Accept:
        'application/json',

      'Content-Type':
        'application/json',
    },
  });


apiClient.interceptors.request.use(
  async config => {

    const tokens =
      await tokenStorage.getTokens();

    if (
      tokens?.accessToken
    ) {
      config.headers.Authorization =
        `Bearer ${tokens.accessToken}`;
    }

    return config;
  },

  error => {
    return Promise.reject(
      error,
    );
  },
);