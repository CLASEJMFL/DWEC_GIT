# Ejercicio 20 · Diagnóstico y configuración de cabeceras CORS

**Dónde se integra:** Documentación (no hay cambios en el cliente)

## Qué ocurre
Al abrir `index.html` por `file://` (origen `null`) o desde un puerto distinto al de la API, el navegador aplica la **Same-Origin Policy**. En la consola aparece:
`Access to fetch at 'http://localhost:3000/...' from origin 'null' has been blocked by CORS policy`.

Si la petición no es "simple" (cuerpo JSON, cabecera `Authorization`, métodos PATCH/DELETE), el navegador envía antes una petición **preflight `OPTIONS`**. Si el servidor no la autoriza, la petición real **ni siquiera se envía**.

## Las 4 cabeceras para permitir peticiones autenticadas desde `http://localhost:5173`
```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```
Con `Allow-Credentials: true` el origen **no puede ser `*`**.

`servidor-cors-ejemplo.js` muestra un servidor Node que las devuelve (`node servidor-cors-ejemplo.js`).

**Archivos de esta carpeta:** `servidor-cors-ejemplo.js`
