import axios from 'axios';
import { getToken } from './authService.js';

export const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000,
  headers: { Accept: 'application/json' }
});

api.interceptors.request.use(config => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
