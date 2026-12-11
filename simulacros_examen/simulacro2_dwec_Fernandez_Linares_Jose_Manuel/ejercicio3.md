# Ejercicio 3: Persistencia en LocalStorage y Sesión

**Archivo:** `apellido1_apellido2_nombre_ejercicio3.js`

## 1. Módulo seguro con try...catch

Crea el objeto `MemoriaLocal` con los métodos `set(clave, valor)` y `get(clave)` utilizando `JSON.stringify()` y `JSON.parse()` para guardar y recuperar información del almacenamiento local del navegador (`localStorage`).

### Método `set(clave, valor)`

Guarda información en el almacenamiento local del navegador.

1. Recibe una clave y un valor.
2. Utiliza `JSON.stringify(valor)` para convertir el valor de JavaScript en una cadena JSON.
3. Utiliza `localStorage.setItem(clave, datos)` para guardar esa cadena.
4. Si ocurre un error, lo captura con `try...catch` y lo muestra en la consola.

### Método `get(clave)`

Recupera información guardada en el almacenamiento local.

1. Recibe la clave del dato que se quiere recuperar.
2. Utiliza `localStorage.getItem(clave)` para obtener el contenido.
3. Si no existe esa clave, devuelve `null`.
4. Si existe, utiliza `JSON.parse()` para convertir la cadena JSON en un valor de JavaScript.
5. Protege la lectura con `try...catch` para capturar posibles errores de sintaxis ante datos corruptos.
6. Si ocurre un error, lo muestra en la consola y devuelve `null`.

## 2. Persistencia bidireccional

Guarda la cola de tickets en `localStorage` bajo la clave `'helpdesk_cola'` cada vez que se cargue el archivo JSON o se cierre un ticket.

Para ello:

- Utiliza `MemoriaLocal.set("helpdesk_cola", tickets)` para guardar la cola de tickets.
- Cuando se carguen los datos desde el archivo JSON, guarda el array actualizado.
- Cuando se cierre un ticket, vuelve a guardar el array con los cambios realizados.

### Recuperar los tickets al cargar la página

Utiliza el evento `DOMContentLoaded`, que se ejecuta cuando el documento HTML ya se ha cargado y puede manipularse.

Cuando se dispara el evento:

1. Se llama a `MemoriaLocal.get("helpdesk_cola")` para recuperar los tickets guardados.
2. Se utiliza `Array.isArray()` para comprobar que el resultado sea un array.
3. Si es un array, se llama a `dibujarCola(ticketsGuardados)` para mostrar los tickets en la página.
4. Si no hay datos o el resultado no es un array, se muestra un mensaje en la consola.

De esta forma, los tickets se pueden recuperar al volver a cargar la página sin necesidad de solicitarlos de nuevo al servidor.

## 3. Registro de actividad en sessionStorage

Guarda en `sessionStorage` la clave `'ultimaAccion'` con la hora formateada mediante `new Date().toLocaleTimeString()` cada vez que el técnico cierre una incidencia.

Para ello:

1. Detecta cuándo se cierra un ticket.
2. Obtiene la hora actual mediante `new Date().toLocaleTimeString()`.
3. Guarda la hora utilizando `sessionStorage.setItem("ultimaAccion", hora)`.
4. El valor se mantiene durante la sesión actual de la pestaña.

## 4. Diferencia entre JSON.stringify() y JSON.parse()

`localStorage` almacena los datos como cadenas de texto. Por eso se necesitan ambos métodos:

| Método | Función |
|---|---|
| `JSON.stringify()` | Convierte un valor de JavaScript en una cadena JSON. |
| `JSON.parse()` | Convierte una cadena JSON en un valor de JavaScript. |

## 5. Métodos y conceptos utilizados

| Elemento | Función |
|---|---|
| `localStorage.setItem()` | Guarda un dato en el almacenamiento local. |
| `localStorage.getItem()` | Recupera un dato mediante su clave. |
| `sessionStorage.setItem()` | Guarda un dato durante la sesión actual. |
| `sessionStorage.getItem()` | Recupera un dato de la sesión actual. |
| `JSON.stringify()` | Convierte un valor de JavaScript en una cadena JSON. |
| `JSON.parse()` | Convierte una cadena JSON en un valor de JavaScript. |
| `try/catch` | Captura errores para que no interrumpan la ejecución. |
| `DOMContentLoaded` | Detecta cuándo el documento HTML está cargado. |
| `Array.isArray()` | Comprueba si un valor es un array. |
| `dibujarCola()` | Muestra los tickets en la página; pertenece a otra parte del proyecto. |
| `new Date()` | Obtiene la fecha y hora actuales. |
| `toLocaleTimeString()` | Devuelve la hora con el formato local. |

## 6. Relación con el resto de ejercicios

- **Ejercicio 2:** utiliza `MemoriaLocal.set()` para guardar los tickets cuando se cierra una incidencia.
- **Ejercicio 3:** proporciona los métodos `set()` y `get()` para guardar y recuperar los datos.
- **Ejercicio 4:** utiliza `MemoriaLocal.set("helpdesk_cola", datosTickets)` para guardar los tickets recibidos del servidor.

Así, cuando se vuelve a cargar la página, el evento `DOMContentLoaded` intenta recuperar la cola guardada y mostrarla sin tener que solicitarla de nuevo al servidor.

## 7. Requisitos del proyecto

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio3.js`.
- Debe existir el objeto `MemoriaLocal`.
- El objeto debe contener los métodos `set(clave, valor)` y `get(clave)`.
- Se debe utilizar `JSON.stringify()` para guardar los datos y `JSON.parse()` para recuperarlos.
- La lectura debe estar protegida mediante `try...catch`.
- La cola de tickets debe guardarse bajo la clave `helpdesk_cola`.
- Se deben guardar los cambios cuando se cargue el JSON o se cierre un ticket.
- Los datos deben recuperarse mediante `DOMContentLoaded`.
- Debe utilizarse `Array.isArray()` para comprobar los datos recuperados.
- Debe llamarse a `dibujarCola()` para mostrar los tickets.
- Se debe guardar la hora de cierre de cada incidencia en `sessionStorage` bajo la clave `ultimaAccion`.