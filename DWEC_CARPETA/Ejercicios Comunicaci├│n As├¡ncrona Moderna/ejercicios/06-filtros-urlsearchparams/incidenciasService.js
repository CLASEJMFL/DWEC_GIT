const API = 'http://localhost:3000';

export async function filtrarIncidencias(filtros = {}) {
  const params = new URLSearchParams();
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor) params.set(clave, valor);                // se omiten los valores vacíos
  }
  const qs = params.toString();
  const res = await fetch(`${API}/incidencias${qs ? `?${qs}` : ''}`);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}
