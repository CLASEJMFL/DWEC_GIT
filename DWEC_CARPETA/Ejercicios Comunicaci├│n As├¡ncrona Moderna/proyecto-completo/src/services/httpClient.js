// Ej. 16: cliente HTTP genérico sobre fetch.
const BASE_URL = 'http://localhost:3000';

export async function apiClient(endpoint, opciones = {}) {
  const { headers, body, ...resto } = opciones;
  const esFormData = body instanceof FormData;       // con FormData el navegador pone el Content-Type (boundary)
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...resto,
    body: body && !esFormData && typeof body !== 'string' ? JSON.stringify(body) : body,
    headers: { ...(esFormData ? {} : { 'Content-Type': 'application/json' }), ...headers }
  });
  if (!res.ok) {
    let msg = `${res.status} ${res.statusText}`;
    try { const p = await res.json(); msg = p.mensaje || p.error || msg; } catch { /* cuerpo no JSON */ }
    throw Object.assign(new Error(msg), { status: res.status });
  }
  if (res.status === 204) return null;
  return res.json();
}
