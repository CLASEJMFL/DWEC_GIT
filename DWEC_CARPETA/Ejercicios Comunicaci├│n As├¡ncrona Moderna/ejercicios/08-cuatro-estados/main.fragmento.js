async function cargar() {
  pintarSkeletons(grid, 3);                              // 1) Loading
  try {
    const datos = await filtrarIncidencias(filtros);
    if (datos.length === 0) return pintarVacio(grid);    // 2) Empty
    renderIncidencias(grid, datos);                      // 3) Success
  } catch (err) {
    pintarError(grid, err.message);                      // 4) Error
  }
}
