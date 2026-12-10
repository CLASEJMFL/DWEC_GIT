// src/services/informeService.js
// Convierte la lista de incidencias a CSV o JSON (cero DOM, cero red)

const COLUMNAS = ['id', 'titulo', 'categoria', 'estado', 'prioridad', 'destacada', 'adjunto'];

// Si la celda lleva ; " o salto de línea, se entrecomilla y se duplican las comillas
function celdaCSV(valor) {
  const texto = String(valor ?? '');
  return /[";\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
}

export const InformeService = {
  // Separador ";" para que Excel en español lo abra en columnas
  aCSV(lista) {
    const filas = lista.map((inc) => COLUMNAS.map((c) => celdaCSV(inc[c])).join(';'));
    return [COLUMNAS.join(';'), ...filas].join('\n');
  },

  aJSON(lista) {
    return JSON.stringify(lista, null, 2);
  }
};