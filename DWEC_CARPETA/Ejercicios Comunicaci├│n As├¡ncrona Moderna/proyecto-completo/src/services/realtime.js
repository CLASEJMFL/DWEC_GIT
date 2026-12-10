// Ej. 30 (Parte B): alertas en vivo cuando otro técnico cierra una incidencia.

// Opción 1: SSE (unidireccional servidor -> cliente). EventSource reconecta solo.
export function conectarSSE(url, { onIncidenciaCerrada, onEstado } = {}) {
  const es = new EventSource(url);
  es.addEventListener('open', () => onEstado?.('conectado'));
  es.addEventListener('error', () => onEstado?.('reconectando'));
  es.addEventListener('incidencia-cerrada', ev => {
    try { onIncidenciaCerrada?.(JSON.parse(ev.data)); } catch { /* mensaje mal formado */ }
  });
  return () => es.close();                    // función de limpieza
}

// Opción 2: WebSocket (bidireccional). La reconexión hay que programarla a mano.
export function conectarWebSocket(url, { onIncidenciaCerrada, onEstado } = {}) {
  let ws, intento = 0, cerradoPorUsuario = false;
  const abrir = () => {
    ws = new WebSocket(url);
    ws.addEventListener('open', () => { intento = 0; onEstado?.('conectado'); });
    ws.addEventListener('message', ev => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.tipo === 'incidencia-cerrada') onIncidenciaCerrada?.(msg);
      } catch { /* ignorar */ }
    });
    ws.addEventListener('close', () => {
      if (cerradoPorUsuario) return;
      onEstado?.('reconectando');
      setTimeout(abrir, Math.min(1000 * 2 ** intento++, 15000));   // backoff exponencial con tope
    });
  };
  abrir();
  return () => { cerradoPorUsuario = true; ws?.close(); };
}
