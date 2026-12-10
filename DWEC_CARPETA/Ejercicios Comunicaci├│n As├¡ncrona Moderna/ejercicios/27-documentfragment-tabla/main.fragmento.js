import { renderizarTabla } from './ui/renderTabla.js';
import { listar } from './services/incidenciasService.js';

renderizarTabla(document.querySelector('#tbody'), await listar());
