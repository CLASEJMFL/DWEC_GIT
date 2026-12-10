# Simulacros DWEC — guía de ejecución y conexión con JSON

Este directorio contiene dos simulacros independientes. Cada uno tiene su propio
`index.html`, sus archivos JavaScript y su archivo JSON de datos.

## 1. Cómo abrir los simulacros

No abras `index.html` directamente con doble clic (`file://`). Las llamadas
`fetch()` necesitan que los archivos se sirvan mediante HTTP.

Desde una terminal, sitúate en esta carpeta (`simulacros_examen`) y ejecuta:

```bash
python -m http.server 8000
```

Después abre en el navegador:

- Simulacro 1: <http://localhost:8000/simulacro1_dwec_Fernandez_Linares_Jose_Manuel/>
- Simulacro 2: <http://localhost:8000/simulacro2_dwec_Fernandez_Linares_Jose_Manuel/>

Para detener el servidor, vuelve a la terminal y pulsa `Ctrl + C`.

---

## 2. Simulacro 1: Carsharing

### Archivos

- `index.html`: estructura de la página y carga los cuatro scripts con `defer`.
- `flota.json`: datos iniciales de la flota.
- `Fernandez_Linares_Jose_Manuel_ejercicio1.js`: declara el array compartido
  `listaVehiculos` y realiza los cálculos de arrays.
- `Fernandez_Linares_Jose_Manuel_ejercicio2.js`: valida el formulario, crea
  vehículos, representa las tarjetas y permite cambiar su disponibilidad.
- `Fernandez_Linares_Jose_Manuel_ejercicio3.js`: guarda y recupera la flota
  mediante `localStorage`.
- `Fernandez_Linares_Jose_Manuel_ejercicio4.js`: descarga el JSON con Fetch,
  permite cancelar la descarga y demuestra `Promise.allSettled()`.

### Cómo está conectado `flota.json`

La conexión se realiza en el ejercicio 4. El botón **Descargar Flota** ejecuta
`sincronizarFlota()` y dentro de esa función se sigue este flujo:

1. `fetch("flota.json", { signal: controlador.signal })` solicita el archivo.
   La ruta es relativa: busca `flota.json` en la misma carpeta que `index.html`.
2. `respuesta.ok` comprueba que el servidor haya respondido correctamente
   (código HTTP dentro del rango 200–299).
3. `await respuesta.json()` lee el cuerpo de la respuesta y convierte el JSON
   en un array de objetos JavaScript.
4. `listaVehiculos = datos` sustituye el contenido actual del array compartido.
5. `renderizarFlota(listaVehiculos)` actualiza las tarjetas de la página.
6. `AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos)` guarda una copia
   persistente en el almacenamiento del navegador.

Por tanto, el archivo JSON no se importa con una etiqueta `<script>` ni se
convierte manualmente en variables: se solicita como recurso HTTP con `fetch()`.

### Forma de cada vehículo

Cada elemento de `flota.json` es un objeto con propiedades como estas:

```json
{
  "matricula": "1234-BCD",
  "vin": "1HGCM82633A004352",
  "modelo": "Modelo de ejemplo",
  "bateria": 85,
  "km": 12000,
  "tarifaMinuto": 0.25,
  "disponible": true
}
```

Los nombres de las propiedades deben coincidir con los que consulta el código:
`matricula`, `vin`, `modelo`, `bateria`, `km`, `tarifaMinuto` y `disponible`.

### Relación entre JSON, array y almacenamiento

- **JSON (`flota.json`)**: fichero de datos inicial que se descarga al pulsar el
  botón. No se modifica cuando se cambia un vehículo desde la web.
- **Array (`listaVehiculos`)**: copia en memoria que utilizan los ejercicios
  mientras la página está abierta.
- **localStorage**: copia guardada en el navegador con la clave
  `dwec_flota_ev`. `JSON.stringify()` convierte el array en texto para guardarlo
  y `JSON.parse()` lo reconstruye al leerlo.
- **sessionStorage**: el ejercicio 2 guarda el contador `cambiosSesion`, que
  solo dura durante la sesión de esa pestaña.

Al iniciar la página, el ejercicio 3 intenta recuperar `dwec_flota_ev`.
Si existe un array válido, lo asigna a `listaVehiculos` y lo muestra. Si no
existe, la lista comienza vacía; pulsa **Descargar Flota** para cargar los
datos originales de `flota.json`.

**Importante:** después de editar vehículos, los cambios se guardan en
`localStorage`, no en `flota.json`. Si vuelves a pulsar **Descargar Flota**,
la descarga del fichero sustituirá el array en memoria por los datos del JSON.

---

## 3. Simulacro 2: Helpdesk

### Archivos

- `index.html`: estructura del formulario, lista y controles de red.
- `tickets.json`: conjunto inicial de incidencias.
- `Fernandez_Linares_Jose_Manuel_ejercicio1.js`: descarga el JSON para calcular
  métricas y formatear los técnicos activos.
- `Fernandez_Linares_Jose_Manuel_ejercicio2.js`: valida el formulario, dibuja
  la cola, calcula el coste pendiente y gestiona el cierre de incidencias.
- `Fernandez_Linares_Jose_Manuel_ejercicio3.js`: encapsula la persistencia en
  `MemoriaLocal` y recupera la cola guardada.
- `Fernandez_Linares_Jose_Manuel_ejercicio4.js`: vuelve a descargar el JSON,
  permite abortar la petición y demuestra `Promise.any()`.

### Cómo está conectado `tickets.json`

En este simulacro hay **dos descargas Fetch independientes**:

**A. Ejercicio 1 — botón de métricas**

1. El evento `click` del botón ejecuta la función asíncrona asociada.
2. `fetch("tickets.json")` solicita el fichero situado junto a `index.html`.
3. Se comprueba `respuesta.ok` para detectar errores HTTP.
4. `await respuesta.json()` convierte el contenido en el array `datosTickets`.
5. Ese array se pasa como argumento a `analizarRendimiento()` y
   `formatearTecnicosActivos()`.
6. Los resultados se muestran en la consola mediante `console.table()`.

Esta descarga se usa para calcular las métricas; por sí sola no guarda los
datos en `localStorage`.

**B. Ejercicio 4 — botón de cargar tickets**

1. El botón ejecuta `cargarTickets()`.
2. `fetch("tickets.json", { signal: controlador.signal })` descarga el fichero.
3. Se valida la respuesta HTTP y se convierte con `respuesta.json()`.
4. `dibujarCola(datosTickets)` entrega los datos al ejercicio 2. Esta función
   actualiza el array compartido `tickets` y crea los elementos de la lista.
5. `MemoriaLocal.set("helpdesk_cola", datosTickets)` guarda una copia en
   `localStorage`.

### Forma de cada incidencia

Cada objeto de `tickets.json` contiene estas propiedades:

```json
{
  "codigo": "INC-901",
  "tecnico": " ana belen cruz ",
  "prioridad": "alta",
  "minutosResolucion": 45,
  "costeHora": 40,
  "resuelto": false
}
```

El código utiliza `codigo`, `tecnico`, `prioridad`, `minutosResolucion`,
`costeHora` y `resuelto`. Los tipos también importan: minutos y coste por hora
son números, y `resuelto` es un booleano (`true` o `false`).

### Relación entre JSON, array y almacenamiento

- **JSON (`tickets.json`)**: datos iniciales descargables. Fetch los lee, pero
  las acciones de la web no reescriben este fichero.
- **Array (`tickets`)**: estado de las incidencias que se están mostrando.
  `dibujarCola(arrayTickets)` actualiza esta variable.
- **localStorage**: el ejercicio 3 recupera la clave `helpdesk_cola`; los
  ejercicios 2 y 4 guardan ahí los cambios y los datos descargados.
  `MemoriaLocal.set()` utiliza `JSON.stringify()` y `MemoriaLocal.get()`
  utiliza `JSON.parse()`.
- **sessionStorage**: al cerrar una incidencia, el ejercicio 2 guarda la hora
  en `ultimaAccion`. Este dato es temporal y pertenece a la sesión de la pestaña.

Al cargar la página, el ejercicio 3 busca `helpdesk_cola`. Si encuentra un
array, lo pasa a `dibujarCola()` para reconstruir la lista. Si no hay datos
guardados, usa el botón **Cargar tickets** para descargar `tickets.json`.

**Importante:** cerrar una incidencia modifica el array `tickets` y guarda
el resultado en `localStorage`; no modifica el fichero `tickets.json`.
Al volver a pulsar **Cargar tickets**, se vuelve a cargar el contenido original
del archivo y se sustituye el estado que se estaba mostrando.

---

## 4. Qué hacen las operaciones JSON principales

| Operación | Para qué sirve |
|---|---|
| `fetch("archivo.json")` | Solicita el fichero al servidor. Devuelve una promesa. |
| `await` | Espera el resultado de una operación asíncrona dentro de una función `async`. |
| `respuesta.ok` | Comprueba si la respuesta HTTP ha sido satisfactoria. |
| `respuesta.json()` | Lee y convierte el cuerpo de la respuesta a datos JavaScript. También devuelve una promesa. |
| `JSON.stringify(valor)` | Convierte un objeto/array JavaScript en texto JSON, útil para almacenarlo. |
| `JSON.parse(texto)` | Convierte texto JSON en un objeto/array JavaScript. |
| `localStorage.setItem(clave, valor)` | Guarda una cadena de forma persistente en el navegador. |
| `localStorage.getItem(clave)` | Recupera la cadena guardada o devuelve `null` si no existe. |

## 5. Si algo no funciona

- **Error al usar Fetch o mensaje de tipo CORS / `Failed to fetch`:** comprueba
  que has iniciado el servidor HTTP y no estás abriendo el HTML con `file://`.
- **Error 404:** comprueba que el nombre del JSON coincide exactamente y que
  está en la misma carpeta que el `index.html` de ese simulacro.
- **No aparecen los datos guardados:** revisa la consola del navegador y
  confirma que estás usando el mismo navegador y la misma dirección/puerto.
  `localStorage` es específico del origen (protocolo, dominio y puerto).
- **El JSON no se puede interpretar:** comprueba comillas dobles, comas entre
  objetos y que no haya una coma sobrante al final del último elemento.
- **Los datos de la página no coinciden con el fichero:** recuerda que
  `localStorage` puede contener una versión anterior. Los botones de descarga
  vuelven a cargar el contenido del fichero JSON correspondiente.

## 6. Orden de carga de los JavaScript

Los `index.html` incluyen los scripts con el atributo `defer`. Esto hace que
el navegador descargue los archivos mientras analiza el HTML y los ejecute
después de analizarlo, respetando el orden en que aparecen. Es importante
porque hay funciones y variables compartidas entre ejercicios: por ejemplo,
`listaVehiculos`, `AlmacenFlota`, `tickets`, `dibujarCola` y `MemoriaLocal`.
