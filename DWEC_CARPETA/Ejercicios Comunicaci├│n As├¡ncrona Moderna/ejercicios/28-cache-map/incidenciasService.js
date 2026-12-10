import { api } from './api.js';

const cache = new Map();

export async function listar(url = '/incidencias') {
  if (cache.has(url)) return cache.get(url);             // sin petición de red
  const { data } = await api.get(url);
  cache.set(url, data);
  return data;
}

export async function crear(datos) {
  const { data } = await api.post('/incidencias', datos);
  cache.clear();                                         // invalidar
  return data;
}

export async function cerrar(id) {
  const { data } = await api.patch(`/incidencias/${id}`, { estado: 'cerrada' });
  cache.clear();
  return data;
}

export async function eliminar(id) {
  await api.delete(`/incidencias/${id}`);
  cache.clear();
  return true;
}
