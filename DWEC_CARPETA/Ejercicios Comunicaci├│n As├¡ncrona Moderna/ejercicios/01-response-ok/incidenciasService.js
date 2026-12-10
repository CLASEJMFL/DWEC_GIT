const API = 'http://localhost:3000';

export async function obtenerIncidenciaPorId(id) {
  const res = await fetch(`${API}/incidencias/${id}`);
  if (!res.ok) {
    throw new Error(`Error HTTP ${res.status} ${res.statusText} al pedir la incidencia ${id}`);
  }
  return res.json();
}
