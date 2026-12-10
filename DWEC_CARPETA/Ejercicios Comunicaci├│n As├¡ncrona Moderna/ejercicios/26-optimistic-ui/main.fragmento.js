import { api } from './services/api.js';

async function destacarOptimista(btn, id) {
  const antes = { votos: Number(btn.dataset.votos), activo: btn.classList.contains('activo') };
  const despues = { votos: antes.activo ? antes.votos - 1 : antes.votos + 1, activo: !antes.activo };

  aplicarVoto(btn, despues);                             // 1) la UI cambia al instante
  try {
    await api.patch(`/incidencias/${id}`, { votos: despues.votos, destacada: despues.activo });  // 2) se confirma en red
  } catch (err) {
    aplicarVoto(btn, antes);                             // 3) rollback si falla
    alert('No se pudo registrar el voto');
  }
}

// En el listener delegado de #grid:  if (btn.dataset.accion === 'destacar') destacarOptimista(btn, id);
