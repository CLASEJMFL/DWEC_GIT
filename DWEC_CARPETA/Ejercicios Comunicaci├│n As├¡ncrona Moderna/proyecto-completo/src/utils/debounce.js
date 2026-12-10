// Ej. 25: debounce con clausuras. 'temporizador' vive en el closure y sobrevive entre llamadas.
export function debounce(fn, espera = 400) {
  let temporizador;
  return function (...args) {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => fn.apply(this, args), espera);
  };
}
