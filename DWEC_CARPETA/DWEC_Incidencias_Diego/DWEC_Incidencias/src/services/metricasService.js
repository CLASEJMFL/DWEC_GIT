// src/services/metricasService.js
// Capa de red: métricas en paralelo y tolerantes a fallos (cero DOM)
import { api } from './api.js';

async function contar(ruta, params = {}) {
  const { data } = await api.get(ruta, { params });
  return data.length;
}

export const MetricasService = {
  async cargar() {
    // allSettled NUNCA rechaza: espera a todas y nos dice cuáles fallaron
    const [total, abiertas, cerradas, tecnicos] = await Promise.allSettled([
      contar('/incidencias'),
      contar('/incidencias', { estado: 'abierta' }),
      contar('/incidencias', { estado: 'cerrada' }),
      contar('/tecnicos') // endpoint secundario OPCIONAL
    ]);

    // Si una petición falló, su valor pasa a null (la vista pondrá "no disponible")
    const valor = (r) => (r.status === 'fulfilled' ? r.value : null);

    return {
      total: valor(total),
      abiertas: valor(abiertas),
      cerradas: valor(cerradas),
      tecnicos: valor(tecnicos)
    };
  }
};