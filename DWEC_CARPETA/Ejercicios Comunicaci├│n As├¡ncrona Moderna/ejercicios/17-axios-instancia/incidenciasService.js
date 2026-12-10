import { api } from './api.js';

export const listar = async () => (await api.get('/incidencias')).data;
export const obtenerPorId = async id => (await api.get(`/incidencias/${id}`)).data;
export const crear = async datos => (await api.post('/incidencias', datos)).data;
export const cambiarPrioridad = async (id, prioridad) => (await api.patch(`/incidencias/${id}`, { prioridad })).data;
export const eliminar = async id => { await api.delete(`/incidencias/${id}`); return true; };
