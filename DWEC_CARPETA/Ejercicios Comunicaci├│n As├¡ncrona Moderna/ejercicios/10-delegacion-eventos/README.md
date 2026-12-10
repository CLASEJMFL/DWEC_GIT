# Ejercicio 10 · Delegación de eventos sobre tarjetas dinámicas

**Dónde se integra:** src/ui/renderIncidencias.js y src/main.js

Un único listener en `#grid` atiende a todas las tarjetas, incluso las creadas después, gracias a `e.target.closest(...)`.

**Archivos de esta carpeta:** `renderIncidencias.fragmento.js`, `main.fragmento.js`
