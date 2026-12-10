import { crear } from './services/incidenciasService.js';

const form = document.querySelector('#formIncidencia');

form.addEventListener('submit', async e => {
  e.preventDefault();                                   // no recargar la página
  const fd = new FormData(form);
  const titulo = fd.get('titulo').trim();
  const aula = fd.get('aula').trim();

  if (titulo.length < 3 || !aula) {
    return alert('El título (mín. 3 caracteres) y el aula son obligatorios');
  }
  await crear({ titulo, aula, prioridad: fd.get('prioridad'), categoria: 'Hardware', estado: 'abierta' });
  form.reset();
  cargar();                                             // vuelve a pintar el listado
});
