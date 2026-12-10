// src/ui/renderIncidencias.js
// Capa de vista: SOLO HTML, cero peticiones de red

// Escapa texto para que un dato malicioso no se interprete como HTML (XSS)
function escapar(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// Estado 1: LOADING (skeletons)
export function pintarLoading(contenedor, cantidad = 6) {
  contenedor.setAttribute('aria-busy', 'true');
  contenedor.innerHTML = Array.from({ length: cantidad }, () => `
    <article class="card skeleton" aria-hidden="true">
      <div class="sk sk-badge"></div>
      <div class="sk sk-titulo"></div>
      <div class="sk sk-linea"></div>
      <div class="sk sk-btn"></div>
    </article>
  `).join('');
}

// Estado 4: ERROR (con botón de reintento)
export function pintarError(contenedor, mensaje) {
  contenedor.setAttribute('aria-busy', 'false');
  contenedor.innerHTML = `
    <div class="estado-msg" style="color: #b91c1c; border-color: #fca5a5;">
       ${escapar(mensaje)} <br><br>
      <button data-accion="reintentar"> Reintentar</button>
    </div>
  `;
}

// Estados 2 y 3: SUCCESS y EMPTY
export function pintarIncidencias(contenedor, lista, hayFiltros = false) {
  contenedor.setAttribute('aria-busy', 'false');

  if (!lista.length) {
    contenedor.innerHTML = hayFiltros
      ? `<div class="estado-msg"> Ninguna incidencia coincide con los filtros o la búsqueda.</div>`
      : `<div class="estado-msg"> Aún no hay incidencias registradas.</div>`;
    return;
  }

  contenedor.innerHTML = lista.map((inc) => {
    const prioridad = inc.prioridad || 'Media';
    const id = escapar(inc.id);
    return `
    <article class="card ${inc.estado === 'cerrada' ? 'cerrada' : ''} ${inc.destacada ? 'destacada' : ''}" data-id="${id}">
      <div class="cabecera-card">
        <span class="badge">${escapar(inc.categoria)}</span>
        <button class="btn-estrella" data-accion="destacar" data-id="${id}" aria-label="Destacar incidencia">${inc.destacada ? '⭐' : '☆'}</button>
      </div>
      <h4>${escapar(inc.titulo)}</h4>
      <p><small>Estado: <strong>${escapar(inc.estado).toUpperCase()}</strong></small></p>
      <label><small>Prioridad: </small>
        <select data-accion="prioridad" data-id="${id}" data-previa="${escapar(prioridad)}">
          ${['Baja', 'Media', 'Alta'].map((p) =>
            `<option value="${p}" ${p === prioridad ? 'selected' : ''}>${p}</option>`).join('')}
        </select>
      </label>
      ${inc.adjunto ? `<p><small>📎 Adjunto: ${escapar(inc.adjunto)}</small></p>` : ''}
      <div class="acciones">
        ${inc.estado !== 'cerrada'
          ? `<button class="btn-cerrar" data-accion="cerrar" data-id="${id}">✔ Cerrar</button>`
          : ''}
        <button class="btn-borrar" data-accion="borrar" data-id="${id}">🗑️</button>
      </div>
    </article>`;
  }).join('');
}

// Aviso temporal (toast) para informar al usuario
export function mostrarAviso(mensaje, tipo = 'info') {
  let toast = document.querySelector('#toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  toast.className = `${tipo} visible`;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('visible'), 3500);
}
// Panel de métricas: null = ese servicio ha fallado
export function pintarMetricas(contenedor, m) {
  const valor = (v) => (v === null ? 'N/D' : v);
  const caida = m.tecnicos === null;

  contenedor.innerHTML = `
    <div class="metrica"><span>Total</span><strong>${valor(m.total)}</strong></div>
    <div class="metrica"><span>Abiertas</span><strong>${valor(m.abiertas)}</strong></div>
    <div class="metrica"><span>Cerradas</span><strong>${valor(m.cerradas)}</strong></div>
    <div class="metrica ${caida ? 'caida' : ''}">
      <span>Técnicos</span>
      <strong>${caida ? '⚠ servicio no disponible' : m.tecnicos}</strong>
    </div>
  `;
}