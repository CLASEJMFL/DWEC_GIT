# Ejercicio 05 · Borrado seguro con respuestas 204 No Content

**Dónde se integra:** src/services/incidenciasService.js (método eliminar)

Un `204` no tiene cuerpo: llamar a `res.json()` lanzaría `SyntaxError: Unexpected end of JSON input`. Por eso se devuelve `true` antes de parsear.

**Archivos de esta carpeta:** `incidenciasService.js`
