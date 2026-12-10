const API = 'http://localhost:3000';
const getJSON = url => fetch(url).then(r => { if (!r.ok) throw new Error(`Error ${r.status}`); return r.json(); });

async function iniciar() {
  try {
    const [incidencias, tecnicos] = await Promise.all([
      getJSON(`${API}/incidencias`),
      getJSON(`${API}/tecnicos`)
    ]);
    const sel = document.querySelector('#selTecnico');
    for (const t of tecnicos) sel.append(new Option(t.nombre, t.id));
    renderIncidencias(grid, incidencias);
  } catch (err) {
    pintarError(grid, err.message);
  }
}
iniciar();
