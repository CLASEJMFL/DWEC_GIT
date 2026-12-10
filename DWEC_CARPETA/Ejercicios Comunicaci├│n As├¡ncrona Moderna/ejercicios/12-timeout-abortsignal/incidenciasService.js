const API = 'http://localhost:3000';

export async function listarConTimeout() {
  try {
    const res = await fetch(`${API}/incidencias`, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return await res.json();
  } catch (err) {
    if (err.name === 'TimeoutError') {
      throw new Error('El servidor tarda demasiado en responder');
    }
    throw err;
  }
}
