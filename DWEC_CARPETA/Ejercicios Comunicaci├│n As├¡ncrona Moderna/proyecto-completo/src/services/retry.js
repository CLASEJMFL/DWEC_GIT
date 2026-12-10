// Ej. 29: reintento automático con espera incremental (backoff lineal: 500, 1000, 1500 ms...)
export async function fetchConReintentos(url, intentos = 3, opciones = {}) {
  let ultimoError;
  for (let i = 0; i < intentos; i++) {
    try {
      const res = await fetch(url, opciones);
      if (!res.ok) {
        // Un 4xx es culpa del cliente: reintentar no lo arreglará. Solo reintentamos 5xx y fallos de red.
        if (res.status < 500) throw Object.assign(new Error(`Error ${res.status}`), { noReintentar: true });
        throw new Error(`Error ${res.status}`);
      }
      return await res.json();
    } catch (err) {
      ultimoError = err;
      if (err.name === 'AbortError' || err.noReintentar) throw err;
      if (i < intentos - 1) await new Promise(r => setTimeout(r, 500 * (i + 1)));
    }
  }
  throw ultimoError;   // error definitivo hacia la interfaz
}
