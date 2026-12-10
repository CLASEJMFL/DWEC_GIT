# Ejercicio 30 · Paginación infinita y arquitectura en tiempo real (SSE / WebSockets)

**Dónde se integra:** index.html, src/main.js y src/services/realtime.js

**Parte A:** un `<div id="centinela-scroll">` al final del listado; cuando entra en pantalla, `IntersectionObserver` pide la siguiente página (`?_page=N&_limit=6`).

**Parte B:** `realtime.js` contiene `conectarSSE` (EventSource, reconecta solo) y `conectarWebSocket` (con reconexión por backoff exponencial). Para probar SSE: `node sse-server.js`, abrir `http://localhost:4000/emitir?id=1` y definir `VITE_SSE_URL=http://localhost:4000/events` en `.env`.

**Archivos de esta carpeta:** `index.fragmento.html`, `parteA.fragmento.js`, `parteB.fragmento.js`, `realtime.js`, `sse-server.js`
