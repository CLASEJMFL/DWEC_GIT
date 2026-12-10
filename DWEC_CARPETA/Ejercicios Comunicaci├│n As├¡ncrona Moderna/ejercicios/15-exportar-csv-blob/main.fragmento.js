import { exportarCSV } from './ui/exportCsv.js';
import { filtrarIncidencias } from './services/incidenciasService.js';

document.querySelector('#btnExportar').addEventListener('click', async () => {
  try {
    exportarCSV(await filtrarIncidencias());
  } catch (err) {
    alert(err.message);
  }
});
