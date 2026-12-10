# Ejercicio 29 · Resiliencia de red con reintento automático

**Dónde se integra:** src/services/retry.js

Se reintenta hasta 3 veces esperando `500 * (i + 1)` ms entre intentos. Los errores 4xx **no** se reintentan (es culpa del cliente) y tampoco los `AbortError`.

Uso: `const datos = await fetchConReintentos("http://localhost:3000/incidencias");`

**Archivos de esta carpeta:** `retry.js`
