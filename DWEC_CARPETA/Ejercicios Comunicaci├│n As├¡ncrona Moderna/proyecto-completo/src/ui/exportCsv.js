// Ej. 15: exportación a CSV con Blob
const COLUMNAS = ['id', 'titulo', 'descripcion', 'categoria', 'prioridad', 'estado', 'aula', 'votos'];
const esc = v => `"${String(v ?? '').replaceAll('"', '""')}"`;   // comillas dobles escapadas según RFC 4180

export function exportarCSV(incidencias, nombre = 'incidencias.csv') {
  const filas = [COLUMNAS.join(','), ...incidencias.map(i => COLUMNAS.map(c => esc(i[c])).join(','))];
  const contenido = '\uFEFF' + filas.join('\n');                 // BOM para que Excel respete las tildes
  const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = nombre;
  document.body.append(a); a.click(); a.remove();
  URL.revokeObjectURL(url);                                       // liberar memoria
}
