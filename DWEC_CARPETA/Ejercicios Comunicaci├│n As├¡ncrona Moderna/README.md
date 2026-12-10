# Batería de 30 ejercicios · Comunicación Asíncrona Moderna (2º DAW · DWEC)

## Estructura
```
ejercicios-DWEC/
├── README.md                     <- este índice
├── ejercicios/
│   ├── 01-response-ok/           <- una carpeta por ejercicio:
│   ├── ...                          README.md (qué hace y dónde se integra)
│   └── 30-scroll-infinito-y-tiempo-real/   + el código de ese ejercicio
└── proyecto-completo/            <- Gestor de Incidencias funcionando con TODOS los ejercicios integrados
```

## Cómo ejecutar el proyecto completo
```bash
cd proyecto-completo
npm install
npm run api      # json-server -> http://localhost:3000   (terminal 1)
npm run dev      # Vite        -> http://localhost:5173   (terminal 2)
```
Usuarios demo: `admin@centro.es / admin` (ve "Eliminar") y `tecnico@centro.es / tecnico`.

## Índice
| Nivel | Ejercicios | Contenido |
|---|---|---|
| 1 · Básico | 01 – 10 | fetch, `response.ok`, CRUD, PATCH, 204, `URLSearchParams`, preview, 4 estados, delegación |
| 2 · Intermedio | 11 – 20 | `AbortController`, timeout, `Promise.all/allSettled`, `Blob`, cliente propio, Axios, progreso, CORS |
| 3 · Avanzado | 21 – 30 | JWT, interceptores, refresh, debounce, Optimistic UI, `DocumentFragment`, caché, retry, scroll infinito, SSE |

## Cómo usar cada carpeta
Los archivos `*.fragmento.js` / `*.fragmento.html` son trozos para **pegar** en el archivo indicado en el README del ejercicio. Los demás (`incidenciasService.js`, `api.js`, `token.js`...) son archivos completos de esa etapa del ejercicio.
El código de cada ejercicio está comentado; la versión integrada y ejecutable está en `proyecto-completo/`.
