// Ej. 27: renderizado masivo con DocumentFragment (un solo reflow).
export function pintarCargandoTabla(tbody) {
  const fila = document.createElement('tr');
  const celda = document.createElement('td');
  celda.colSpan = 6; celda.textContent = 'Cargando…';
  fila.append(celda);
  tbody.replaceChildren(fila);
}

export function renderizarTabla(tbody, registros) {
  const fragmento = document.createDocumentFragment();
  for (const r of registros) {
    const tr = document.createElement('tr');
    for (const v of [r.id, r.titulo, r.categoria, r.prioridad, r.estado, r.aula]) {
      const td = document.createElement('td');
      td.textContent = v ?? '';
      tr.append(td);
    }
    fragmento.append(tr);
  }
  tbody.replaceChildren(fragmento);          // una única operación sobre el DOM vivo
}
