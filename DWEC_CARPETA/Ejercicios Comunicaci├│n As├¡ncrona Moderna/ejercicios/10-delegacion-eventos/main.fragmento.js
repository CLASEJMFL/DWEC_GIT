import { obtenerIncidenciaPorId, crear } from './services/incidenciasService.js';

// UN solo listener para todas las tarjetas
grid.addEventListener('click', async e => {
  const btn = e.target.closest('button[data-accion]');
  if (!btn) return;
  const id = btn.closest('.card').dataset.id;

  if (btn.dataset.accion === 'duplicar') {
    const { id: _quitar, ...copia } = await obtenerIncidenciaPorId(id);   // sin 'id' para que el servidor genere otro
    await crear({ ...copia, titulo: `${copia.titulo} (copia)` });
    cargar();
  }
});
