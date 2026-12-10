import { apiClient } from './httpClient.js';

export const listar = () => apiClient('/incidencias');
export const obtenerPorId = id => apiClient(`/incidencias/${id}`);
export const crear = datos => apiClient('/incidencias', { method: 'POST', body: datos });
export const cambiarPrioridad = (id, prioridad) => apiClient(`/incidencias/${id}`, { method: 'PATCH', body: { prioridad } });
export const eliminar = id => apiClient(`/incidencias/${id}`, { method: 'DELETE' });
