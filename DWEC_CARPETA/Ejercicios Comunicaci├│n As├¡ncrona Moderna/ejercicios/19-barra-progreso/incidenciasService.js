import { api } from './api.js';

export async function crear(datos, onProgress) {
  const { data } = await api.post('/incidencias', datos, {
    onUploadProgress: eventoProgreso => {
      if (eventoProgreso.total) {
        onProgress?.(Math.round((eventoProgreso.loaded * 100) / eventoProgreso.total));
      }
    }
  });
  return data;
}
