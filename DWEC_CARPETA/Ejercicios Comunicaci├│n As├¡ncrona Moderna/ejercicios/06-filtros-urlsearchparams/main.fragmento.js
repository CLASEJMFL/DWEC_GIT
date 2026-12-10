const filtros = { categoria: '', estado: '' };

const recargar = async () => renderIncidencias(grid, await filtrarIncidencias(filtros));

document.querySelector('#filtroCategoria').addEventListener('change', e => { filtros.categoria = e.target.value; recargar(); });
document.querySelector('#filtroEstado').addEventListener('change', e => { filtros.estado = e.target.value; recargar(); });
