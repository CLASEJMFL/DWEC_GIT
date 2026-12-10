const API = 'http://localhost:3000';

// PATCH es preferible a PUT: PUT reemplaza el recurso ENTERO (hay que reenviar todos los campos y se
// pueden sobrescribir cambios ajenos). PATCH envía solo { prioridad }: menos tráfico y menos riesgo.
export async function cambiarPrioridad(id, nuevaPrioridad) {
  const res = await fetch(`${API}/incidencias/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prioridad: nuevaPrioridad })
  });
  if (!res.ok) throw new Error(`Error ${res.status} al cambiar la prioridad`);
  return res.json();
}
