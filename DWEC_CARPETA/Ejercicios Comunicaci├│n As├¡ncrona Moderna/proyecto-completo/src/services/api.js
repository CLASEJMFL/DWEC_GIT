// Ej. 17, 18, 22 y 24: instancia centralizada de Axios.
import axios from 'axios';
import { getToken, setToken, clearToken } from './authService.js';

export const BASE_URL = 'http://localhost:3000';

export const api = axios.create({            // Ej. 17
  baseURL: BASE_URL,
  timeout: 5000,
  headers: { Accept: 'application/json' }
});

// Ej. 22: el token se adjunta solo; incidenciasService.js no sabe nada de autenticación.
api.interceptors.request.use(config => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Ej. 24: 401 -> intento de renovación silenciosa -> si falla, limpiar sesión y avisar a la UI.
api.interceptors.response.use(
  respuesta => respuesta,
  async err => {
    const original = err.config;
    if (err.response?.status === 401 && original && !original._reintentado) {
      original._reintentado = true;           // evita bucles infinitos
      try {
        // withCredentials:true == fetch(..., { credentials: 'include' }): envía la cookie del refresh token
        const { data } = await axios.post(`${BASE_URL}/api/refresh`, {}, { withCredentials: true });
        setToken(data.token);
        original.headers.Authorization = `Bearer ${data.token}`;
        return api(original);                 // reintenta la petición original
      } catch {
        clearToken();
        window.dispatchEvent(new CustomEvent('sesion-expirada'));
      }
    }
    return Promise.reject(err);
  }
);

// Ej. 18: los tres escenarios de error de Axios + timeout.
export function describirError(err) {
  if (err.name === 'TimeoutError') return err.message;
  if (err.response) {                          // 1) el servidor respondió con 4xx/5xx
    const d = err.response.data;
    return d?.mensaje || d?.error || `El servidor respondió con ${err.response.status} ${err.response.statusText}`;
  }
  if (err.request) {                           // 2) petición enviada, sin respuesta (caída, CORS, timeout de axios)
    return err.code === 'ECONNABORTED'
      ? 'El servidor tarda demasiado en responder'
      : 'No hay respuesta del servidor. ¿Está json-server encendido?';
  }
  return `Error en la configuración de la petición: ${err.message}`; // 3) error antes de enviar
}

export const esAbort = err => axios.isCancel(err) || err.name === 'AbortError';
