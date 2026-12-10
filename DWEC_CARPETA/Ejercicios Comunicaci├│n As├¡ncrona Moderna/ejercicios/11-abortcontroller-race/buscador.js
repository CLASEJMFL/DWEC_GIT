const API = 'http://localhost:3000';
let controller = null;

export async function buscar(q) {
  controller?.abort();                                   // cancela la petición anterior
  controller = new AbortController();
  try {
    const res = await fetch(`${API}/incidencias?q=${encodeURIComponent(q)}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    renderIncidencias(grid, await res.json());
  } catch (err) {
    if (err.name === 'AbortError') return;               // cancelación voluntaria: NO es un error
    pintarError(grid, err.message);
  }
}
