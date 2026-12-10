// src/services/incidenciasService.js
// Capa de red: SOLO Axios, cero DOM
import { api } from './api.js';

const RECURSO = '/incidencias';

// Convierte los errores de Axios en mensajes legibles.
// La cancelación (ERR_CANCELED) se deja pasar tal cual: no es un fallo.
function traducirError(err, mensaje) {
  if (err.code === 'ERR_CANCELED') return err;
  if (err.response) return new Error(`${mensaje} (HTTP ${err.response.status})`);
  return new Error(`${mensaje}: no hay conexión con el servidor`);
}

export const IncidenciasService = {
  // GET con filtros combinados, búsqueda y cancelación (AbortSignal)
  async listar({ texto = '', estado = '', categoria = '' } = {}, signal) {
    try {
      const params = {};
      if (texto) params['titulo:contains'] = texto;
      if (estado) params.estado = estado;
      if (categoria) params.categoria = categoria;

      const { data } = await api.get(RECURSO, { params, signal });
      return data;
    } catch (err) {
      throw traducirError(err, 'Error al cargar incidencias');
    }
  },

  // POST (json-server espera JSON, así que sacamos los campos del FormData)
  async crear(formData) {
    try {
      const nueva = {
        titulo: formData.get('titulo'),
        categoria: formData.get('categoria'),
        estado: 'abierta',
        prioridad: 'Media',
        destacada: false,
        adjunto: formData.get('archivo')?.name || null
      };
      const { data } = await api.post(RECURSO, nueva);
      return data;
    } catch (err) {
      throw traducirError(err, 'Error al registrar la incidencia');
    }
  },

  // PATCH: actualización parcial
  async cerrar(id) {
    try {
      const { data } = await api.patch(`${RECURSO}/${id}`, { estado: 'cerrada' });
      return data;
    } catch (err) {
      throw traducirError(err, 'No se pudo cerrar la incidencia');
    }
  },
  // PATCH genérico: prioridad, destacada...
  async actualizar(id, cambios) {
    try {
      const { data } = await api.patch(`${RECURSO}/${id}`, cambios);
      return data;
    } catch (err) {
      throw traducirError(err, 'No se pudo guardar el cambio');
    }
  },
  // DELETE
  async eliminar(id) {
    try {
      await api.delete(`${RECURSO}/${id}`);
      return true;
    } catch (err) {
      throw traducirError(err, 'No se pudo eliminar la incidencia');
    }
  }
};