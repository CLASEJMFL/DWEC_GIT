import axios from 'axios';
import { setToken, clearToken } from './authService.js';

const BASE_URL = 'http://localhost:3000';
export const api = axios.create({ baseURL: BASE_URL, timeout: 5000 });

api.interceptors.response.use(
  respuesta => respuesta,
  async err => {
    const original = err.config;
    if (err.response?.status === 401 && original && !original._reintentado) {
      original._reintentado = true;
      try {
        const { data } = await axios.post(`${BASE_URL}/api/refresh`, {}, { withCredentials: true });
        setToken(data.token);
        original.headers.Authorization = `Bearer ${data.token}`;
        return api(original);                            // reintenta la petición original
      } catch {
        clearToken();                                    // versión simple: limpiar y volver al login
        window.dispatchEvent(new CustomEvent('sesion-expirada'));
      }
    }
    return Promise.reject(err);
  }
);
