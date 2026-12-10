# Ejercicio 28 · Caché en memoria con Map() e invalidación tras escritura

**Dónde se integra:** src/services/incidenciasService.js

Las consultas GET se guardan en un `Map` (clave = URL). Si la URL ya está cacheada se devuelve al instante, sin red. Tras `crear`, `cerrar` o `eliminar` se limpia la caché para no mostrar datos obsoletos.

**Archivos de esta carpeta:** `incidenciasService.js`
