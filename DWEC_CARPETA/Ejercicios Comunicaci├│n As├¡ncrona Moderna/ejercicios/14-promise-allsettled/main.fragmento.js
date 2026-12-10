const API = 'http://localhost:3000';
const getJSON = url => fetch(url).then(r => { if (!r.ok) throw new Error(`Error ${r.status}`); return r.json(); });

async function cargarStats() {
  const [total, correo] = await Promise.allSettled([
    getJSON(`${API}/incidencias`),
    getJSON(`${API}/api/estado-mail`)                    // ruta inexistente a propósito
  ]);
  document.querySelector('#statTotal').textContent =
    total.status === 'fulfilled' ? `Total: ${total.value.length}` : 'Total: no disponible';
  document.querySelector('#statMail').textContent =
    correo.status === 'fulfilled' ? 'Correo: OK' : 'Correo: no disponible';
}
cargarStats();
