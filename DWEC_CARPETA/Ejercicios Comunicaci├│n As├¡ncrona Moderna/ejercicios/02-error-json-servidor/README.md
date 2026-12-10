# Ejercicio 02 · Lectura del mensaje de error JSON del servidor

**Dónde se integra:** src/services/incidenciasService.js (método crear)

Cuando `!res.ok`, se intenta leer el cuerpo JSON para extraer `mensaje` o `error`. El `try/catch` interno evita fallar si el cuerpo no es JSON.

**Archivos de esta carpeta:** `incidenciasService.js`
