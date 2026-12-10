# Ejercicio 01 · Inspección de red y validación con response.ok

**Dónde se integra:** src/services/incidenciasService.js

`fetch()` solo rechaza la promesa cuando falla la **red** (servidor caído, DNS, CORS). Un 404 o 500 es una respuesta HTTP válida: la promesa se resuelve y, si no compruebas `res.ok`, el código sigue por el camino "feliz".

**Prueba:** en la consola, `obtenerIncidenciaPorId(999).catch(e => console.log(e.message))` y mira la pestaña Network (filtro Fetch/XHR): la petición sale en rojo con 404.

**Archivos de esta carpeta:** `incidenciasService.js`
