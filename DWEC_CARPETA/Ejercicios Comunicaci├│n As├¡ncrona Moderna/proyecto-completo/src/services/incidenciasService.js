// Capa de red (versión final con Axios). Ejercicios: 4, 5, 6, 12, 17, 19, 28.
// No toca el DOM: solo devuelve datos o lanza errores.
import { api } from './api.js';

const cache = new Map();                 // Ej. 28: clave = URL de la consulta GET
const invalidarCache = () => cache.clear();

// Ej. 6: URLSearchParams omitiendo los parámetros vacíos
export function construirQuery({ categoria, estado, q, page, limit } = {}) {
  const p = new URLSearchParams();
  const add = (k, v) => { if (v !== undefined && v !== null && String(v).trim() !== '') p.set(k, v); };
  add('categoria', categoria);
  add('estado', estado);
  add('q', q);                           // búsqueda de texto completo de json-server
  add('_page', page);
  add('_limit', limit);
  return p.toString();
}

// Ej. 12 + 28: listado con timeout de 4 s, cancelación externa y caché
export async function listar({ filtros = {}, page, limit, signal } = {}) {
  const qs = construirQuery({ ...filtros, page, limit });
  const url = `/incidencias${qs ? `?${qs}` : ''}`;
  if (cache.has(url)) return cache.get(url);              // sin petición de red

  const timeoutSignal = AbortSignal.timeout(4000);
  const combinada = AbortSignal.any(signal ? [signal, timeoutSignal] : [timeoutSignal]);
  try {
    const { data } = await api.get(url, { signal: combinada });
    cache.set(url, data);
    return data;
  } catch (err) {
    if (timeoutSignal.aborted && !signal?.aborted) {
      throw Object.assign(new Error('El servidor tarda demasiado en responder'), { name: 'TimeoutError' });
    }
    throw err;
  }
}

export const obtenerPorId = async id => (await api.get(`/incidencias/${id}`)).data;

// Ej. 19: onProgress recibe el porcentaje (0-100) de la subida
export async function crear(datos, onProgress) {
  const { data } = await api.post('/incidencias', datos, {
    onUploadProgress: e => { if (onProgress && e.total) onProgress(Math.round((e.loaded * 100) / e.total)); }
  });
  invalidarCache();
  return data;
}

/* Ej. 4: PATCH vs PUT.
 * PUT reemplaza el recurso ENTERO: habría que reenviar todos los campos y, si otro usuario cambió otro campo
 * mientras tanto, lo pisaríamos. PATCH envía solo lo que cambia: menos tráfico y menos riesgo de sobrescribir. */
export async function cambiarPrioridad(id, nuevaPrioridad) {
  const { data } = await api.patch(`/incidencias/${id}`, { prioridad: nuevaPrioridad });
  invalidarCache();
  return data;
}

export async function asignarTecnico(id, tecnicoId) {
  const { data } = await api.patch(`/incidencias/${id}`, { tecnicoId: tecnicoId ? Number(tecnicoId) : null });
  invalidarCache();
  return data;
}

export async function votar(id, { votos, destacada }) {           // Ej. 26
  const { data } = await api.patch(`/incidencias/${id}`, { votos, destacada });
  invalidarCache();
  return data;
}

export async function cerrar(id) {
  const { data } = await api.patch(`/incidencias/${id}`, { estado: 'cerrada' });
  invalidarCache();
  return data;
}

// Ej. 5: axios ya devuelve data vacía ('') ante un 204, no intenta parsear JSON -> no hay SyntaxError.
export async function eliminar(id) {
  const res = await api.delete(`/incidencias/${id}`);
  invalidarCache();
  return res.status === 204 ? true : res.data;
}

// Ej. 10: duplicar = leer la original y hacer POST de una copia sin 'id'
export async function duplicar(id) {
  const { id: _omitido, ...copia } = await obtenerPorId(id);
  return crear({ ...copia, titulo: `${copia.titulo} (copia)`, estado: 'abierta', votos: 0, destacada: false });
}

export const obtenerTecnicos = async () => (await api.get('/tecnicos')).data;   // Ej. 13

export async function contarIncidencias() {                        // Ej. 14
  const res = await api.get('/incidencias', { params: { _limit: 1 } });
  return Number(res.headers['x-total-count'] ?? res.data.length);
}

export const estadoCorreo = async () => (await api.get('/api/estado-mail')).data; // Ej. 14: ruta inexistente a propósito
