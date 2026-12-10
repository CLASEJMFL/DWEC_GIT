# Gestor de Incidencias · Solución de los 30 ejercicios (2º DAW · DWEC)

## Cómo ejecutarlo
```bash
npm install
npm run api      # json-server en http://localhost:3000   (terminal 1)
npm run dev      # Vite en http://localhost:5173          (terminal 2)
npm run seed     # (opcional) añade 500 incidencias para el Ej. 27
npm run sse      # (opcional) servidor SSE del Ej. 30B; copia .env.example a .env y activa VITE_SSE_URL
```
Usuarios demo: `admin@centro.es / admin` y `tecnico@centro.es / tecnico` (solo el admin ve "Eliminar").

## Dónde está cada ejercicio
| Nº | Archivo | Qué hay |
|---|---|---|
| 1 | `services/incidenciasService.fetch.js` | `obtenerIncidenciaPorId` con `!res.ok` |
| 2 | `services/incidenciasService.fetch.js` | `crear()` lee `payload.mensaje` / `payload.error` |
| 3 | `index.html`, `main.js` (submit) | prioridad + aula, `preventDefault`, `trim` |
| 4 | `incidenciasService.js`, `renderIncidencias.js` | `cambiarPrioridad` con PATCH + select en la tarjeta |
| 5 | `incidenciasService(.fetch).js` | `eliminar` con 204 |
| 6 | `incidenciasService.js` | `construirQuery` con `URLSearchParams` |
| 7 | `main.js` | preview con `URL.createObjectURL` + `revokeObjectURL` |
| 8 | `renderIncidencias.js`, `main.js` | `pintarSkeletons`, vacío, error |
| 9 | `main.js` | botón `disabled` + `finally` |
| 10 | `main.js`, `renderIncidencias.js` | `closest('button[data-accion]')` en `#grid` |
| 11 | `pruebas.js` (`pruebas.raceCondition()` en consola) | `AbortController` + `AbortError` |
| 12 | `incidenciasService.js` | `AbortSignal.timeout(4000)` → `TimeoutError` |
| 13 | `main.js` (`iniciar`), `db.json` | `Promise.all` incidencias + técnicos |
| 14 | `main.js` (`cargarStats`) | `Promise.allSettled` |
| 15 | `ui/exportCsv.js` | `Blob` + enlace temporal |
| 16 | `services/httpClient.js` | `apiClient` |
| 17 | `services/api.js` | `axios.create` |
| 18 | `services/api.js` (`describirError`) | `response` / `request` / `message` |
| 19 | `incidenciasService.js`, `main.js` | `onUploadProgress` |
| 20 | este documento (abajo) | CORS |
| 21 | `services/authService.js` | login simulado + JWT en `sessionStorage` |
| 22 | `services/api.js` | interceptor de request (Bearer) |
| 23 | `utils/token.js`, `renderIncidencias.js` | `leerDatosToken`, ocultar "Eliminar" |
| 24 | `services/api.js` | interceptor 401 + refresh silencioso |
| 25 | `utils/debounce.js`, `main.js` | debounce 400 ms + AbortController |
| 26 | `main.js` (`destacarOptimista`) | Optimistic UI + rollback |
| 27 | `ui/renderTabla.js`, `scripts/seed500.js` | `DocumentFragment` + `replaceChildren` |
| 28 | `incidenciasService.js` | `Map` como caché + `clear()` tras escrituras |
| 29 | `services/retry.js` | `fetchConReintentos` |
| 30 | `main.js` (A), `services/realtime.js` + `server/sse-server.js` (B) | `IntersectionObserver`, SSE/WebSocket |

## Respuestas teóricas
**Ej. 1 – ¿Por qué `fetch()` no entra en `catch` con un 404?** Porque `fetch` solo rechaza la promesa cuando falla la comunicación (red caída, CORS, DNS). Un 404 o 500 es una respuesta HTTP válida, así que la promesa se resuelve y hay que comprobar `res.ok` (o `res.status`) manualmente. En Network verás la petición en rojo con status 404, pero JavaScript sigue su flujo normal.

**Ej. 4 – PATCH vs PUT.** PUT sustituye el recurso completo (hay que reenviar todos los campos y se pueden pisar cambios ajenos); PATCH envía solo los campos modificados: menos datos y menos riesgo de sobrescribir.

**Ej. 7/19 – Adjuntos.** `json-server` no procesa `multipart/form-data` (crearía un registro vacío), por eso se guarda solo el nombre del fichero. Para subir de verdad haría falta un backend con `multer` (Node) o equivalente; `onUploadProgress` funcionará igual de bien con `FormData`. Para ver la barra avanzar, activa *Slow 3G* en DevTools.

**Ej. 20 – CORS.** Abrir `index.html` por `file://` (origen `null`) o desde otro puerto hace que el navegador aplique la *Same-Origin Policy*: bloquea la lectura de la respuesta y muestra *"blocked by CORS policy"*. Si la petición no es "simple" (JSON, `Authorization`, PATCH/DELETE), el navegador envía antes una petición **preflight `OPTIONS`**; si el servidor no la autoriza, la petición real ni se envía. Cabeceras que debe devolver el backend para `http://localhost:5173` con autenticación:
```
Access-Control-Allow-Origin: http://localhost:5173     (con credenciales NO puede ser *)
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

**Ej. 21 – sessionStorage vs cookie HttpOnly+Secure.** Cualquier script inyectado por XSS puede leer `sessionStorage`. Una cookie `HttpOnly` es invisible para JS y `Secure` solo viaja por HTTPS (hay que protegerla de CSRF con `SameSite`). En producción es preferible la cookie.

**Ej. 23 – Importante.** Decodificar el JWT con `atob` solo sirve para mejorar la interfaz (ocultar botones). La seguridad real la impone el servidor verificando la firma y el rol.

**Ej. 24 – Refresh.** `json-server` no tiene `/api/refresh`: la petición falla y el interceptor limpia el token y lanza el evento `sesion-expirada`, que abre el login. Con un backend real, el mismo código reintentaría la petición original con el token nuevo. Para probar el 401, borra o caduca el token en DevTools → Application → Session Storage.
