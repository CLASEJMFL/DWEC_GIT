// Ej. 11: prueba de race condition. En la consola del navegador:  await pruebas.raceCondition()
import { listar } from './services/incidenciasService.js';
import { esAbort } from './services/api.js';

export async function raceCondition() {
  const c1 = new AbortController();
  const primera = listar({ filtros: { q: 'proyector' }, signal: c1.signal })
    .then(d => console.log('1ª búsqueda completada (NO debería verse)', d.length))
    .catch(err => esAbort(err) ? console.log('1ª búsqueda cancelada en red ✔ (sin mensaje de error al usuario)') : console.error(err));

  c1.abort();                                                     // llega la 2ª búsqueda: cancelamos la 1ª
  const segunda = listar({ filtros: { q: 'wifi' } }).then(d => console.log('2ª búsqueda OK:', d.length, 'resultados'));
  await Promise.all([primera, segunda]);
  // Mira la pestaña Network: la 1ª petición aparece como "(canceled)".
}
