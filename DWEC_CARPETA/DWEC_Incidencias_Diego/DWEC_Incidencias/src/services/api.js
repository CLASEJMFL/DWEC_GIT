// src/services/api.js
// Instancia ÚNICA de Axios para toda la app (cero DOM aquí)
import axios from 'https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm';

const TOKEN_KEY = 'token';

export const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000
});

function leerToken() {
  return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
}

function borrarToken() {
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

// Interceptor de PETICIÓN: añade el Bearer token a todas las llamadas
api.interceptors.request.use((config) => {
  const token = leerToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor de RESPUESTA: si el servidor devuelve 401, cerramos sesión
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      borrarToken();
      window.location.href = 'login.html';
    }
    return Promise.reject(error);
  }
);