import { debounce } from './utils/debounce.js';
import { buscar } from './buscador.js';                  // el buscador con AbortController del ejercicio 11

document.querySelector('#inputBuscar').addEventListener(
  'input',
  debounce(e => buscar(e.target.value.trim()), 400)
);
