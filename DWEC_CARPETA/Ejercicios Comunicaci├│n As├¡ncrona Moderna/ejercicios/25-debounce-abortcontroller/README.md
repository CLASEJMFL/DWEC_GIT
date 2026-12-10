# Ejercicio 25 · Buscador inteligente: Debounce + AbortController

**Dónde se integra:** src/utils/debounce.js y src/main.js

`debounce` usa una **clausura** (`temporizador`) para esperar 400 ms tras la última pulsación. Además se mantiene el `AbortController` por si una consulta previa sigue en curso.

**Archivos de esta carpeta:** `main.fragmento.js`, `debounce.js`
