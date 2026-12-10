# Ejercicio 11 · Eliminación de race conditions con AbortController

**Dónde se integra:** src/main.js (buscador)

Cada búsqueda nueva cancela la anterior **en red**. El `AbortError` se ignora a propósito para no mostrar un error falso al usuario.

**Prueba:** en la consola `buscar("pro"); buscar("proyector");` — la primera aparece como *(canceled)* en Network.

**Archivos de esta carpeta:** `buscador.js`
