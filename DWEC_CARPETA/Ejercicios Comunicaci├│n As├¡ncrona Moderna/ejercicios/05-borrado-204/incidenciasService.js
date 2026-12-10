const API = 'http://localhost:3000';

export async function eliminar(id) {
  const res = await fetch(`${API}/incidencias/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Error ${res.status} al eliminar`);
  if (res.status === 204) return true;                  // sin cuerpo: NO llamar a res.json()
  return res.json();                                    // cualquier otro éxito: JSON parseado
}
