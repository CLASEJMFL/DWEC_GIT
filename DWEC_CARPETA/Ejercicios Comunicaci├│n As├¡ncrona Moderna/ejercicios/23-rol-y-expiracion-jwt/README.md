# Ejercicio 23 · Decodificación de rol y control de expiración del JWT

**Dónde se integra:** src/utils/token.js y renderIncidencias.js

Se decodifica el segundo segmento con `atob()` + `JSON.parse()` y se compara `Date.now() >= exp * 1000`. El botón "Eliminar" solo se pinta si el rol es `admin`.

⚠ Decodificar **no** es verificar: la seguridad real la impone el servidor comprobando la firma.

**Archivos de esta carpeta:** `renderIncidencias.fragmento.js`, `token.js`
