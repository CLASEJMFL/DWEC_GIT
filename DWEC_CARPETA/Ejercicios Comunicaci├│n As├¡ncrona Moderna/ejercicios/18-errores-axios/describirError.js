export function describirError(err) {
  if (err.response) {                                    // 1) el servidor respondió con 4xx / 5xx
    const d = err.response.data;
    return d?.mensaje || d?.error || `El servidor respondió con ${err.response.status} ${err.response.statusText}`;
  }
  if (err.request) {                                     // 2) petición enviada, sin respuesta (red caída, timeout)
    return 'No hay respuesta del servidor. ¿Está json-server encendido?';
  }
  return `Error en la configuración de la petición: ${err.message}`;   // 3) fallo antes de enviar
}
