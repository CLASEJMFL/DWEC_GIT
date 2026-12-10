import { IncidenciasService } from './services/incidenciasService.js';
import { MetricasService } from './services/metricasService.js';
import { InformeService } from './services/informeService.js';
import { pintarIncidencias, pintarLoading, pintarError, mostrarAviso, pintarMetricas } from './ui/renderIncidencias.js';
import { descargarArchivo } from './ui/descargar.js';

const grid = document.querySelector('#grid');
const form = document.querySelector('#formIncidencia');
const btnCrear = document.querySelector('#btnCrear');
const inputBuscar = document.querySelector('#inputBuscar');
const selEstado = document.querySelector('#filtroEstado');
const selCategoria = document.querySelector('#filtroCategoria');
const metricasEl = document.querySelector('#metricas');
const btnExportar = document.querySelector('#btnExportar');
const selFormato = document.querySelector('#formatoExport');

let controladorBusqueda = null;
let ultimaLista = []; // lo que se ve ahora en pantalla (para exportar)

// Utilidad Debounce
function debounce(fn, espera = 350) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), espera);
  };
}

// Lee el estado actual de todos los controles de filtrado
function leerFiltros() {
  return {
    texto: inputBuscar.value.trim(),
    estado: selEstado.value,
    categoria: selCategoria.value
  };
}

// Carga principal: cancela la petición anterior en vuelo y lanza la nueva
async function cargarYRenderizar() {
  if (controladorBusqueda) controladorBusqueda.abort();
  controladorBusqueda = new AbortController();

  pintarLoading(grid);

  try {
    const filtros = leerFiltros();
    const datos = await IncidenciasService.listar(filtros, controladorBusqueda.signal);
    ultimaLista = datos;
    const hayFiltros = Boolean(filtros.texto || filtros.estado || filtros.categoria);
    pintarIncidencias(grid, datos, hayFiltros);
  } catch (err) {
    if (err.code === 'ERR_CANCELED') return; // Cancelación intencionada
    pintarError(grid, err.message);
  }
}

// Métricas: tienen su propio try/catch, así un fallo aquí nunca afecta al listado
async function cargarMetricas() {
  try {
    pintarMetricas(metricasEl, await MetricasService.cargar());
  } catch (err) {
    console.error('Error inesperado en métricas:', err);
  }
}

// Patrón OPTIMISTIC UI: se pinta el cambio YA y se confirma con el servidor.
// Si el PATCH falla, se revierte (rollback) y se avisa al usuario.
async function aplicarOptimista({ card, id, cambios, aplicar, revertir }) {
  if (card.dataset.pendiente) {
    revertir();
    return;
  }
  card.dataset.pendiente = '1';
  aplicar(); // 1. cambio visual instantáneo
  try {
    await IncidenciasService.actualizar(id, cambios); // 2. PATCH en segundo plano
  } catch (err) {
    revertir(); // 3. rollback si falla
    mostrarAviso(`${err.message}. Se ha restaurado el valor anterior.`, 'error');
  } finally {
    delete card.dataset.pendiente;
  }
}

// 1. Alta de incidencia
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  btnCrear.disabled = true;
  btnCrear.textContent = 'Guardando...';

  try {
    await IncidenciasService.crear(new FormData(form));
    form.reset();
    await cargarYRenderizar();
    cargarMetricas();
  } catch (err) {
    alert(err.message);
  } finally {
    btnCrear.disabled = false;
    btnCrear.textContent = 'Registrar';
  }
});

// 2. Buscador en tiempo real (Debounce 350 ms + AbortController)
const buscarConRetraso = debounce(() => cargarYRenderizar(), 350);
inputBuscar.addEventListener('input', buscarConRetraso);

// 3. Filtros por estado y categoría (sin debounce: son selects)
selEstado.addEventListener('change', cargarYRenderizar);
selCategoria.addEventListener('change', cargarYRenderizar);

// 4. Exportar informe (Blob + createObjectURL + revokeObjectURL)
btnExportar.addEventListener('click', () => {
  if (!ultimaLista.length) {
    mostrarAviso('No hay incidencias para exportar con los filtros actuales.', 'error');
    return;
  }

  const fecha = new Date().toISOString().slice(0, 10);

  if (selFormato.value === 'json') {
    descargarArchivo(`informe-incidencias-${fecha}.json`,
      InformeService.aJSON(ultimaLista), 'application/json');
  } else {
    // El BOM (\uFEFF) hace que Excel muestre bien las tildes
    descargarArchivo(`informe-incidencias-${fecha}.csv`,
      '\uFEFF' + InformeService.aCSV(ultimaLista), 'text/csv;charset=utf-8');
  }
  mostrarAviso(`Informe exportado (${ultimaLista.length} incidencias).`);
});

// 5. Cambio de prioridad desde el desplegable de la tarjeta
grid.addEventListener('change', (e) => {
  const select = e.target.closest('select[data-accion="prioridad"]');
  if (!select) return;

  const card = select.closest('.card');
  const previa = select.dataset.previa;
  const nueva = select.value;

  aplicarOptimista({
    card,
    id: select.dataset.id,
    cambios: { prioridad: nueva },
    aplicar: () => { select.dataset.previa = nueva; },
    revertir: () => { select.value = previa; select.dataset.previa = previa; }
  });
});

// 6. Delegación de eventos en el grid (Cerrar, Destacar, Borrar, Reintentar)
grid.addEventListener('click', async (e) => {
  const boton = e.target.closest('button[data-accion]');
  if (!boton) return;

  const { accion, id } = boton.dataset;

  try {
    if (accion === 'reintentar') {
      await cargarYRenderizar();
      cargarMetricas();
    } else if (accion === 'cerrar') {
      await IncidenciasService.cerrar(id);
      await cargarYRenderizar();
      cargarMetricas();
    } else if (accion === 'destacar') {
      const card = boton.closest('.card');
      const antes = card.classList.contains('destacada');
      aplicarOptimista({
        card,
        id,
        cambios: { destacada: !antes },
        aplicar: () => {
          card.classList.toggle('destacada', !antes);
          boton.textContent = !antes ? '⭐' : '☆';
        },
        revertir: () => {
          card.classList.toggle('destacada', antes);
          boton.textContent = antes ? '⭐' : '☆';
        }
      });
    } else if (accion === 'borrar') {
      await IncidenciasService.eliminar(id);
      boton.closest('.card').remove();
      cargarMetricas();
    }
  } catch (err) {
    alert(err.message);
  }
});

// Arranque inicial: listado y métricas se lanzan A LA VEZ, sin esperarse
cargarYRenderizar();
cargarMetricas();