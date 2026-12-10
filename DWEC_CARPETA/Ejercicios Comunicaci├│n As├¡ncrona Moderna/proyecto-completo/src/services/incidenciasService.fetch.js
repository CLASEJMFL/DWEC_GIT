// Versión con FETCH NATIVO de los ejercicios 1 a 6 y 12 (antes de migrar a Axios en el Ej. 17).
// Se pueden importar desde main.js o probar desde la consola.
import { apiClient } from './httpClient.js';

const API = 'http://localhost:3000';

/* Ej. 1: fetch() solo rechaza la promesa ante fallos de RED (servidor caído, DNS, CORS...).
 * Un 404 o un 500 SON respuestas válidas para el navegador: la promesa se resuelve y, si no miras res.ok,
 * el código sigue por el camino "feliz" y falla más tarde (por ejemplo al leer datos inexistentes). */
export async function obtenerIncidenciaPorId(id) {
  const res = await fetch(`${API}/incidencias/${id}`);
  if (!res.ok) throw new Error(`Error HTTP ${res.status} ${res.statusText} al pedir la incidencia ${id}`);
  return res.json();
}

// Ej. 2: leer el JSON de error del servidor (mensaje / error / texto por defecto)
export async function crear(datos) {
  const res = await fetch(`${API}/incidencias`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos)
  });
  if (!res.ok) {
    let payload = null;
    try { payload = await res.json(); } catch { /* sin cuerpo JSON */ }
    throw new Error(payload?.mensaje || payload?.error || 'No se pudo crear la incidencia');
  }
  return res.json();
}

// Ej. 4: PATCH con solo el campo que cambia (ver comentario PATCH vs PUT en incidenciasService.js)
export async function cambiarPrioridad(id, nuevaPrioridad) {
  const res = await fetch(`${API}/incidencias/${id}`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prioridad: nuevaPrioridad })
  });
  if (!res.ok) throw new Error(`Error ${res.status} al cambiar la prioridad`);
  return res.json();
}

// Ej. 5: un 204 no tiene cuerpo -> res.json() lanzaría SyntaxError
export async function eliminar(id) {
  const res = await fetch(`${API}/incidencias/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Error ${res.status} al eliminar`);
  if (res.status === 204) return true;
  return res.json();
}

// Ej. 6
export async function filtrarIncidencias({ categoria, estado } = {}) {
  const p = new URLSearchParams();
  if (categoria) p.set('categoria', categoria);
  if (estado) p.set('estado', estado);
  const res = await fetch(`${API}/incidencias?${p}`);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

// Ej. 12: timeout automático de 4 s
export async function listarConTimeout() {
  try {
    const res = await fetch(`${API}/incidencias`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return await res.json();
  } catch (err) {
    if (err.name === 'TimeoutError') throw new Error('El servidor tarda demasiado en responder');
    throw err;
  }
}

// Ej. 16: el servicio refactorizado sobre apiClient
export const listarConClient = () => apiClient('/incidencias');
export const crearConClient = datos => apiClient('/incidencias', { method: 'POST', body: datos });
export const eliminarConClient = id => apiClient(`/incidencias/${id}`, { method: 'DELETE' });
