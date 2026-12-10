import { cambiarPrioridad } from './services/incidenciasService.js';

grid.addEventListener('change', async e => {
  const sel = e.target.closest('select[data-accion="prioridad"]');
  if (!sel) return;
  try {
    await cambiarPrioridad(sel.closest('.card').dataset.id, sel.value);
  } catch (err) {
    alert(err.message);
    cargar();                                           // volver al estado real
  }
});
