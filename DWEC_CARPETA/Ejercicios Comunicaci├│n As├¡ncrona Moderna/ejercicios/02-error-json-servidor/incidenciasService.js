const API = 'http://localhost:3000';

export async function crear(datos) {
  const res = await fetch(`${API}/incidencias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  if (!res.ok) {
    let payload = null;
    try { payload = await res.json(); } catch { /* el cuerpo no era JSON */ }
    throw new Error(payload?.mensaje || payload?.error || 'No se pudo crear la incidencia');
  }
  return res.json();
}
