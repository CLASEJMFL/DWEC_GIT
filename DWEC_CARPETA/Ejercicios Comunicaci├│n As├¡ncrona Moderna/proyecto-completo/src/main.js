// Orquestador: conecta eventos del DOM con la capa de servicios y la capa de vista.
import './styles.css';
import { listar, crear, cambiarPrioridad, asignarTecnico, votar, cerrar, eliminar, duplicar,
         obtenerTecnicos, contarIncidencias, estadoCorreo } from './services/incidenciasService.js';
import { describirError, esAbort } from './services/api.js';
import { login, logout, sesionActual } from './services/authService.js';
import { pintarSkeletons, pintarVacio, pintarError, renderIncidencias, aplicarVoto } from './ui/renderIncidencias.js';
import { renderizarTabla, pintarCargandoTabla } from './ui/renderTabla.js';
import { exportarCSV } from './ui/exportCsv.js';
import { conectarSSE } from './services/realtime.js';
import { debounce } from './utils/debounce.js';
import * as pruebas from './pruebas.js';

window.pruebas = pruebas;                                   // Ej. 11: usable desde la consola

const $ = s => document.querySelector(s);
const grid = $('#grid'), tablaWrap = $('#tablaWrap'), tbody = $('#tbody');
const LIMIT = 6;
const state = { filtros: { categoria: '', estado: '', q: '' }, vista: 'tarjetas', page: 1, hasMore: true, cargando: false, tecnicos: [] };
let controller = null;                                      // Ej. 11 / 25: cancelación de la consulta en curso

/* ---------- utilidades de UI ---------- */
let tMensaje;
function notificar(texto, tipo = 'ok') {
  const m = $('#mensaje');
  m.textContent = texto; m.className = tipo;
  clearTimeout(tMensaje);
  tMensaje = setTimeout(() => { m.textContent = ''; m.className = ''; }, 4000);
}
const esAdmin = () => sesionActual()?.rol === 'admin';

function refrescarSesionUI() {
  const s = sesionActual();
  $('#usuarioActual').textContent = s ? `${s.sub} (${s.rol})` : 'Invitado';
  $('#btnLogin').hidden = Boolean(s);
  $('#btnLogout').hidden = !s;
}

/* ---------- carga de datos (Ej. 8, 11, 12, 25, 30A) ---------- */
async function cargar({ append = false } = {}) {
  controller?.abort();                                      // cancela la petición anterior (race condition)
  controller = new AbortController();
  const { signal } = controller;
  const modoTabla = state.vista === 'tabla';

  if (!append) {
    state.page = 1;
    state.hasMore = !modoTabla;
    modoTabla ? pintarCargandoTabla(tbody) : pintarSkeletons(grid, 3);          // Loading
  }
  state.cargando = true;

  try {
    const datos = await listar({
      filtros: state.filtros,
      page: modoTabla ? undefined : state.page,
      limit: modoTabla ? undefined : LIMIT,
      signal
    });
    state.hasMore = !modoTabla && datos.length === LIMIT;

    if (modoTabla) {
      datos.length ? renderizarTabla(tbody, datos) : tbody.replaceChildren();
      return;
    }
    if (!append && datos.length === 0) return pintarVacio(grid);                // Empty
    renderIncidencias(grid, datos, { append, tecnicos: state.tecnicos, esAdmin: esAdmin() }); // Success
  } catch (err) {
    if (esAbort(err)) return;                               // cancelación voluntaria: NO es un error para el usuario
    if (append) state.page--;
    const msg = describirError(err);
    if (modoTabla) notificar(msg, 'error');
    else if (append) notificar(msg, 'error');
    else pintarError(grid, msg, () => cargar());                                // Error
  } finally {
    if (controller?.signal === signal) state.cargando = false;
  }
}

/* ---------- Ej. 30A: scroll infinito con IntersectionObserver ---------- */
new IntersectionObserver(entradas => {
  if (entradas[0].isIntersecting && state.hasMore && !state.cargando && state.vista === 'tarjetas') {
    state.page++;
    cargar({ append: true });
  }
}, { rootMargin: '200px' }).observe($('#centinela-scroll'));

/* ---------- Ej. 10, 26: delegación de eventos en #grid (un único listener de click) ---------- */
grid.addEventListener('click', async e => {
  const btn = e.target.closest('button[data-accion]');
  if (!btn) return;
  const card = btn.closest('.card');
  const id = card.dataset.id;
  try {
    switch (btn.dataset.accion) {
      case 'duplicar':
        await duplicar(id); notificar('Incidencia duplicada'); cargar(); break;
      case 'cerrar':
        await cerrar(id); notificar('Incidencia cerrada'); cargar(); break;
      case 'eliminar':
        if (!esAdmin()) return;                            // defensa extra; el servidor debe validar igualmente
        if (!confirm('¿Eliminar la incidencia?')) return;
        await eliminar(id); notificar('Incidencia eliminada'); cargar(); break;
      case 'destacar': await destacarOptimista(btn, id); break;
    }
  } catch (err) {
    notificar(describirError(err), 'error');
  }
});

grid.addEventListener('change', async e => {               // selects de prioridad / técnico
  const sel = e.target.closest('select[data-accion]');
  if (!sel) return;
  const id = sel.closest('.card').dataset.id;
  try {
    if (sel.dataset.accion === 'prioridad') await cambiarPrioridad(id, sel.value);
    if (sel.dataset.accion === 'tecnico') await asignarTecnico(id, sel.value);
    notificar('Cambios guardados');
  } catch (err) {
    notificar(describirError(err), 'error');
    cargar();                                               // volver al estado real del servidor
  }
});

/* Ej. 26: Optimistic UI + rollback */
async function destacarOptimista(btn, id) {
  const antes = { votos: Number(btn.dataset.votos), activo: btn.classList.contains('activo') };
  const despues = { votos: antes.activo ? antes.votos - 1 : antes.votos + 1, activo: !antes.activo };
  aplicarVoto(btn, despues);                                // 1) la UI cambia al instante
  try {
    await votar(id, { votos: despues.votos, destacada: despues.activo });  // 2) luego se confirma en red
  } catch (err) {
    aplicarVoto(btn, antes);                                // 3) rollback si falla
    notificar(`No se pudo registrar el voto: ${describirError(err)}`, 'error');
  }
}

/* ---------- Ej. 3, 7, 9, 19: formulario de alta ---------- */
const form = $('#formIncidencia');
const preview = $('#previewAdjunto');
let urlPreview = null;

function liberarPreview() {
  if (urlPreview) { URL.revokeObjectURL(urlPreview); urlPreview = null; }
  preview.hidden = true; preview.removeAttribute('src');
}

$('#adjunto').addEventListener('change', e => {            // Ej. 7
  liberarPreview();
  const fichero = e.target.files[0];
  if (!fichero) return;
  if (!fichero.type.startsWith('image/')) { notificar('El adjunto debe ser una imagen', 'error'); e.target.value = ''; return; }
  urlPreview = URL.createObjectURL(fichero);
  preview.src = urlPreview; preview.hidden = false;
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(form);
  const titulo = fd.get('titulo').trim();
  const aula = fd.get('aula').trim();
  if (titulo.length < 3) return notificar('El título debe tener al menos 3 caracteres', 'error');
  if (!aula) return notificar('Indica el aula', 'error');

  const fichero = fd.get('adjunto');
  const datos = {
    titulo, aula,
    descripcion: fd.get('descripcion').trim(),
    categoria: fd.get('categoria'), prioridad: fd.get('prioridad'),
    tecnicoId: fd.get('tecnicoId') ? Number(fd.get('tecnicoId')) : null,
    estado: 'abierta', votos: 0, destacada: false,
    adjunto: fichero?.name || null                          // json-server no guarda ficheros; ver RESPUESTAS.md
  };

  const btn = $('#btnRegistrar'), barra = $('#barraProgreso');
  btn.disabled = true; btn.textContent = 'Registrando...';  // Ej. 9: evita envíos duplicados
  try {
    await crear(datos, pct => { barra.style.width = `${pct}%`; });   // Ej. 19
    form.reset(); liberarPreview();
    notificar('Incidencia registrada');
    cargar();
  } catch (err) {
    notificar(describirError(err), 'error');
  } finally {                                               // se ejecuta SIEMPRE, falle o no la petición
    btn.disabled = false; btn.textContent = 'Registrar';
    setTimeout(() => { barra.style.width = '0'; }, 600);
  }
});

/* ---------- Filtros, búsqueda (Ej. 6, 25), vista y exportación ---------- */
$('#filtroCategoria').addEventListener('change', e => { state.filtros.categoria = e.target.value; cargar(); });
$('#filtroEstado').addEventListener('change', e => { state.filtros.estado = e.target.value; cargar(); });
$('#inputBuscar').addEventListener('input', debounce(e => { state.filtros.q = e.target.value.trim(); cargar(); }, 400));

$('#btnVista').addEventListener('click', e => {
  state.vista = state.vista === 'tarjetas' ? 'tabla' : 'tarjetas';
  const tabla = state.vista === 'tabla';
  grid.hidden = tabla; tablaWrap.hidden = !tabla;
  e.target.textContent = tabla ? 'Ver como tarjetas' : 'Ver como tabla';
  cargar();
});

$('#btnExportar').addEventListener('click', async () => {  // Ej. 15
  try { exportarCSV(await listar({ filtros: state.filtros })); }
  catch (err) { notificar(describirError(err), 'error'); }
});

/* ---------- Sesión (Ej. 21, 23, 24) ---------- */
const dlg = $('#dlgLogin');
$('#btnLogin').addEventListener('click', () => dlg.showModal());
$('#btnCancelarLogin').addEventListener('click', () => dlg.close());
$('#btnLogout').addEventListener('click', () => { logout(); refrescarSesionUI(); cargar(); });
$('#formLogin').addEventListener('submit', async e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  try {
    await login(fd.get('email'), fd.get('password'));
    $('#errorLogin').textContent = '';
    dlg.close(); refrescarSesionUI(); cargar();             // se vuelve a pintar para mostrar/ocultar "Eliminar"
  } catch (err) {
    $('#errorLogin').textContent = err.message;
  }
});
window.addEventListener('sesion-expirada', () => {          // lo emite el interceptor 401 de api.js
  refrescarSesionUI(); notificar('Tu sesión ha caducado', 'error'); dlg.showModal();
});

/* ---------- Ej. 14: estadísticas tolerantes a fallos ---------- */
async function cargarStats() {
  const [total, correo] = await Promise.allSettled([contarIncidencias(), estadoCorreo()]);
  $('#statTotal').textContent = total.status === 'fulfilled' ? `Total: ${total.value}` : 'Total: no disponible';
  $('#statMail').textContent = correo.status === 'fulfilled' ? 'Correo: OK' : 'Correo: no disponible';
}

/* ---------- Ej. 30B: alertas en vivo (opcional) ---------- */
const sseUrl = import.meta.env?.VITE_SSE_URL;
if (sseUrl) {
  conectarSSE(sseUrl, {
    onIncidenciaCerrada: ({ id, tecnico }) => { notificar(`${tecnico ?? 'Un técnico'} cerró la incidencia #${id}`); cargar(); },
    onEstado: estado => console.info('[SSE]', estado)
  });
}

/* ---------- Arranque (Ej. 13) ---------- */
async function iniciar() {
  refrescarSesionUI();
  cargarStats();
  pintarSkeletons(grid, 3);
  try {
    // Carga en paralelo; listar() deja la primera página en caché, así cargar() la pinta al instante
    const [tecnicos] = await Promise.all([obtenerTecnicos(), listar({ page: 1, limit: LIMIT })]);
    state.tecnicos = tecnicos;
    for (const t of tecnicos) $('#selTecnico').append(new Option(t.nombre, t.id));
    cargar();
  } catch (err) {
    pintarError(grid, describirError(err), iniciar);
  }
}
iniciar();
