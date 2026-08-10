import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://YOUR_BACKEND_URL/api/v1',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});