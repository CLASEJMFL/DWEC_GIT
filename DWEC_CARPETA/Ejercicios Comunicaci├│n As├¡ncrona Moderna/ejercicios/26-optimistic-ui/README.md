# Ejercicio 26 · Optimistic UI con Rollback

**Dónde se integra:** src/main.js y src/ui/renderIncidencias.js

El contador y el estilo cambian **al instante**; después se envía el PATCH. Si falla, se restaura el estado anterior (rollback) y se avisa.

**Archivos de esta carpeta:** `renderIncidencias.fragmento.js`, `main.fragmento.js`, `estilos.css`
