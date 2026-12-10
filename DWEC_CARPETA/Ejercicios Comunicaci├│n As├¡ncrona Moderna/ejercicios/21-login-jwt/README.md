# Ejercicio 21 · Flujo de login y almacenamiento del token JWT

**Dónde se integra:** src/services/authService.js

`json-server` no tiene `/login`, así que se **simula** la respuesta del POST con un JWT `header.payload.signature` en Base64.

**sessionStorage vs cookie HttpOnly + Secure:** cualquier script inyectado (XSS) puede leer `sessionStorage`. Una cookie `HttpOnly` es invisible para JS y `Secure` solo viaja por HTTPS (hay que protegerla de CSRF con `SameSite`), por eso es más segura en producción.

Usuario demo: `admin@centro.es` / `admin`.

**Archivos de esta carpeta:** `authService.js`, `login.fragmento.html`, `main.fragmento.js`
