# Ejercicio 24 · Gestión de sesión caducada (401) y renovación silenciosa

**Dónde se integra:** src/services/api.js

Un interceptor de respuesta captura el `401`. Primero intenta renovar el token con `POST /api/refresh` (`withCredentials: true` equivale a `credentials: "include"` en fetch) y reintenta la petición original **una sola vez** (`_reintentado` evita bucles). Si falla, borra el token y avisa a la UI para ir al login.

`json-server` no tiene `/api/refresh`: la renovación fallará y se verá la redirección al login.

**Archivos de esta carpeta:** `api.js`, `main.fragmento.js`
