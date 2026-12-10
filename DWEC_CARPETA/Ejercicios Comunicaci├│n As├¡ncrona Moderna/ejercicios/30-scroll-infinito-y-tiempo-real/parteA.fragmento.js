const LIMIT = 6;
let page = 1;
let hayMas = true;
let cargando = false;

async function cargarPagina() {
  cargando = true;
  try {
    const res = await fetch(`http://localhost:3000/incidencias?_page=${page}&_limit=${LIMIT}`);
    if (!res.ok) throw new Error(`Error ${res.status}`);
    const datos = await res.json();
    hayMas = datos.length === LIMIT;
    renderIncidencias(grid, datos, { append: true });    // añade, no reemplaza
  } catch (err) {
    page--;                                              // permitir reintentar la misma página
    console.error(err);
  } finally {
    cargando = false;
  }
}

new IntersectionObserver(entradas => {
  if (entradas[0].isIntersecting && hayMas && !cargando) {
    page++;
    cargarPagina();
  }
}, { rootMargin: '200px' }).observe(document.querySelector('#centinela-scroll'));

cargarPagina();
