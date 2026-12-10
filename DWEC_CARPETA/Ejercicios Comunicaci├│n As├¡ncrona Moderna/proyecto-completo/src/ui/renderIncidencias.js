// Capa de vista: solo toca el DOM, nunca hace peticiones. Ejercicios 3, 4, 8, 10, 23, 26.
const PRIORIDADES = ['Baja', 'Media', 'Alta'];

function el(tag, { text, className, dataset = {}, attrs = {} } = {}, ...hijos) {
  const nodo = document.createElement(tag);
  if (text !== undefined) nodo.textContent = text;          // textContent: seguro frente a XSS
  if (className) nodo.className = className;
  Object.assign(nodo.dataset, dataset);
  for (const [k, v] of Object.entries(attrs)) nodo.setAttribute(k, v);
  nodo.append(...hijos);
  return nodo;
}

/* ---- Ej. 8: los 4 estados (Loading / Success / Empty / Error) ---- */
export function pintarSkeletons(contenedor, cantidad = 3) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < cantidad; i++) {
    frag.append(el('article', { className: 'card skeleton', attrs: { 'aria-hidden': 'true' } },
      el('div', { className: 'sk-linea sk-titulo' }),
      el('div', { className: 'sk-linea' }),
      el('div', { className: 'sk-linea sk-corta' })));
  }
  contenedor.replaceChildren(frag);
}

export function pintarVacio(contenedor, texto = 'No hay incidencias que coincidan con los filtros.') {
  contenedor.replaceChildren(el('p', { className: 'estado vacio', text: texto }));
}

export function pintarError(contenedor, texto, onReintentar) {
  const btn = el('button', { text: 'Reintentar', attrs: { type: 'button' } });
  btn.addEventListener('click', onReintentar);
  contenedor.replaceChildren(el('div', { className: 'estado error' }, el('p', { text: `⚠ ${texto}` }), btn));
}

/* ---- Ej. 26: actualización visual del botón de votos (también la usa el rollback) ---- */
export function aplicarVoto(btn, { votos, activo }) {
  btn.dataset.votos = votos;
  btn.classList.toggle('activo', activo);
  btn.textContent = `⭐ ${votos}`;
}

function crearSelect(opciones, valorActual, accion, etiqueta, vacio) {
  const sel = el('select', { dataset: { accion }, attrs: { 'aria-label': etiqueta } });
  if (vacio) sel.append(el('option', { text: vacio, attrs: { value: '' } }));
  for (const { valor, texto } of opciones) sel.append(el('option', { text: texto, attrs: { value: valor } }));
  sel.value = valorActual ?? '';
  return sel;
}

export function crearTarjeta(inc, { tecnicos = [], esAdmin = false } = {}) {
  const btnVoto = el('button', { className: 'btn-voto', dataset: { accion: 'destacar' }, attrs: { type: 'button' } });
  aplicarVoto(btnVoto, { votos: inc.votos ?? 0, activo: Boolean(inc.destacada) });

  const acciones = el('div', { className: 'acciones' }, btnVoto,
    el('button', { text: 'Duplicar', dataset: { accion: 'duplicar' }, attrs: { type: 'button' } }));        // Ej. 10
  if (inc.estado === 'abierta') {
    acciones.append(el('button', { text: 'Cerrar', dataset: { accion: 'cerrar' }, attrs: { type: 'button' } }));
  }
  if (esAdmin) {                                                                                           // Ej. 23
    acciones.append(el('button', { text: 'Eliminar', className: 'peligro', dataset: { accion: 'eliminar' }, attrs: { type: 'button' } }));
  }

  return el('article', { className: `card prio-${(inc.prioridad ?? 'Baja').toLowerCase()}`, dataset: { id: inc.id } },
    el('h3', { text: inc.titulo }),
    el('p', { text: inc.descripcion || 'Sin descripción' }),
    el('p', { className: 'meta', text: `${inc.categoria} · ${inc.aula || 'Sin aula'} · ${inc.estado}` }),
    el('div', { className: 'selectores' },
      crearSelect(PRIORIDADES.map(p => ({ valor: p, texto: p })), inc.prioridad, 'prioridad', 'Prioridad'),           // Ej. 4
      crearSelect(tecnicos.map(t => ({ valor: t.id, texto: t.nombre })), inc.tecnicoId, 'tecnico', 'Técnico', 'Sin asignar')), // Ej. 13
    acciones);
}

export function renderIncidencias(contenedor, lista, { append = false, ...opciones } = {}) {
  const frag = document.createDocumentFragment();
  for (const inc of lista) frag.append(crearTarjeta(inc, opciones));
  if (append) contenedor.append(frag); else contenedor.replaceChildren(frag);
}
