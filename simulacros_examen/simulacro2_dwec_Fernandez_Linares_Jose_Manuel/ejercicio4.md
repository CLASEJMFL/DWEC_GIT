# Ejercicio 4: Fetch, Cancelación y Concurrencia

**Archivo:** `apellido1_apellido2_nombre_ejercicio4.js`

## 1. Fetch local y control HTTP

Al pulsar `#btn-cargar-tickets`, ejecuta una función asíncrona (`async/await`) que solicite el archivo `tickets.json`.

Comprueba `if (!respuesta.ok)` y lanza un error con el código HTTP si la respuesta no es correcta.

Informa en `#log-red` mientras la descarga esté pendiente. Al completarse, limpia el aviso, muestra la lista de tickets y guarda los datos en `localStorage`.

### Función `cargarTickets()`

Se declara con `async` porque utiliza operaciones asíncronas y `await`.

**Paso 1: crear el controlador**

Se crea un objeto `AbortController` que permitirá cancelar la petición si el usuario pulsa el botón correspondiente.

**Paso 2: realizar el Fetch**

Se utiliza `fetch("tickets.json")` para solicitar el archivo local.

La petición recibe la propiedad `signal` del controlador para poder cancelarla.

`await` espera la respuesta antes de continuar dentro de la función, sin bloquear el resto de la página.

**Paso 3: comprobar el estado HTTP**

Se utiliza `respuesta.ok` para comprobar si la petición ha sido correcta.

- Si devuelve `true`, el estado HTTP está entre 200 y 299.
- Si devuelve `false`, se lanza un error utilizando `throw` e incluyendo `respuesta.status`, que contiene el código HTTP.

**Paso 4: convertir la respuesta a JSON**

Se utiliza `await respuesta.json()` para convertir el contenido recibido en datos JavaScript.

`json()` también devuelve una promesa, por lo que necesita `await`.

**Paso 5: mostrar y guardar los datos**

- `dibujarCola(datosTickets)`: muestra los tickets en la interfaz.
- `MemoriaLocal.set("helpdesk_cola", datosTickets)`: guarda los datos en `localStorage`.

Estas funciones pertenecen a otras partes del proyecto.

**Paso 6: informar del estado de la descarga**

Se utiliza el elemento `#log-red` para mostrar mensajes como «Descargando tickets...».

Cuando la descarga termina correctamente, se limpia el aviso.

**Paso 7: gestionar errores**

Se utiliza `catch` para capturar los errores producidos durante la petición o el procesamiento.

- Si `error.name` es `"AbortError"`, significa que la petición se ha cancelado.
- Si es otro error, se muestra el mensaje correspondiente y se puede escribir el error en la consola.

**Paso 8: liberar el controlador**

Se utiliza `finally` para poner el controlador a `null` cuando la operación termina, tanto si ha tenido éxito como si ha fallado o se ha cancelado.

## 2. Cancelación con AbortController

Emplea un `AbortController` pasando su `signal` al `fetch()`.

Al pulsar `#btn-abortar-tickets`, cancela la petición en curso con `abort()` y captura en el `catch` el error `AbortError` para mostrar un aviso controlado en `#log-red`.

### Variable global `controlador`

Se utiliza una variable global para guardar el controlador de la petición activa.

- Si vale `null`, no hay una petición que podamos cancelar.
- Si contiene un controlador, el botón de cancelar puede utilizarlo.
- Se declara fuera de las funciones para que ambos botones puedan acceder a la misma variable.

### ¿Cómo funciona AbortController?

| Elemento | Función |
|---|---|
| `AbortController` | Crea un controlador para cancelar operaciones compatibles. |
| `signal` | Conecta la petición con el controlador. |
| `abort()` | Solicita la cancelación de la petición. |
| `AbortError` | Error que se produce cuando se cancela la petición. |

### Proceso de cancelación

1. El usuario pulsa `#btn-abortar-tickets`.
2. Se comprueba que exista un controlador.
3. Se ejecuta `controlador.abort()`.
4. El `fetch()` detecta la cancelación.
5. El error llega al bloque `catch`.
6. Se comprueba si `error.name === "AbortError"`.
7. Se muestra un aviso controlado en `#log-red`.

## 3. Redundancia con Promise.any()

Al pulsar `#btn-servidor-rapido`, ejecuta `Promise.any()` con tres promesas simulando nodos espejo.

Las tres promesas deben comportarse de la siguiente manera:

1. Una promesa que rechace inmediatamente con `new Error('Nodo Europa caído')`.
2. Una promesa con `setTimeout` de 900 ms que resuelva con `'Conectado a Nodo América (900ms)'`.
3. Una promesa con `setTimeout` de 400 ms que resuelva con `'Conectado a Nodo Asia (400ms)'`.

Muestra en `#log-red` la respuesta del primer servidor disponible y captura `AggregateError` en caso de fallo total.

### Función `buscarServidorRapido()`

Esta función simula tres servidores para comprobar cuál responde correctamente antes.

| Servidor | Resultado | Tiempo |
|---|---|---|
| Europa | Rechaza la promesa | Inmediato |
| América | Resuelve correctamente | 900 ms |
| Asia | Resuelve correctamente | 400 ms |

### ¿Qué hace Promise.any()?

`Promise.any()` devuelve el resultado de la primera promesa que se resuelve correctamente.

No se detiene porque una promesa falle: sigue esperando a que alguna de las otras se resuelva.

En este ejercicio:

- Europa falla inmediatamente.
- América responde a los 900 ms.
- Asia responde a los 400 ms.

Por tanto, el resultado esperado es:

`Conectado a Nodo Asia (400ms)`

### resolve() y reject()

- `resolve(valor)`: indica que una promesa se ha completado correctamente.
- `reject(error)`: indica que una promesa ha fallado.

### setTimeout()

Permite ejecutar una función después del tiempo indicado.

Se utiliza para simular el tiempo que tarda cada servidor en responder.

### Gestionar el fallo total

Si todas las promesas se rechazan, `Promise.any()` lanza un error de tipo `AggregateError`.

- `AggregateError`: indica que todas las promesas han fallado.
- `error.errors`: permite consultar los errores individuales.

En ese caso, se muestra en `#log-red` un mensaje indicando que todos los servidores están caídos.

## 4. MAIN: eventos de los botones

Se utiliza `addEventListener("click", ...)` para ejecutar una función cuando el usuario pulsa cada botón.

- `#btn-cargar-tickets`: llama a `cargarTickets()`.
- `#btn-abortar-tickets`: comprueba si existe un controlador y ejecuta `abort()`.
- `#btn-servidor-rapido`: llama a `buscarServidorRapido()`.

El MAIN conecta las acciones del usuario con las funciones que realizan el trabajo.

## 5. Elementos del DOM

Se utiliza `document.getElementById()` para obtener los botones y el elemento `log-red`.

| Elemento | Función |
|---|---|
| `btn-cargar-tickets` | Inicia la descarga de tickets. |
| `btn-abortar-tickets` | Cancela la petición activa. |
| `btn-servidor-rapido` | Inicia la simulación de los tres servidores. |
| `log-red` | Muestra mensajes de descarga, cancelación y conexión. |

## 6. Conceptos que debes memorizar

| Concepto | Para qué sirve |
|---|---|
| `async` | Declara una función asíncrona. |
| `await` | Espera el resultado de una promesa dentro de una función asíncrona. |
| `fetch()` | Realiza una petición HTTP. |
| `respuesta.ok` | Comprueba si el estado HTTP es satisfactorio. |
| `respuesta.status` | Obtiene el código de estado HTTP. |
| `respuesta.json()` | Convierte la respuesta a datos JSON. |
| `AbortController` | Crea un controlador para cancelar operaciones compatibles. |
| `signal` | Conecta la petición con el controlador. |
| `abort()` | Solicita la cancelación de la petición. |
| `try` | Contiene el código que puede producir un error. |
| `catch` | Captura y gestiona errores. |
| `finally` | Se ejecuta al terminar, haya error o no. |
| `Promise.any()` | Devuelve la primera promesa que se cumple correctamente. |
| `resolve()` | Cumple una promesa. |
| `reject()` | Rechaza una promesa. |
| `setTimeout()` | Ejecuta una función después de un tiempo determinado. |
| `AggregateError` | Error que `Promise.any()` lanza si todas las promesas fallan. |
| `addEventListener()` | Detecta eventos, como los clics en los botones. |

## 7. Diferencia importante: Promise.any() y Promise.allSettled()

- `Promise.any()`: busca la primera promesa que se cumpla correctamente.
- `Promise.allSettled()`: espera a que todas terminen y devuelve el resultado individual de cada una, tanto si se cumplen como si se rechazan.

## 8. Relación con los ejercicios anteriores

- **Ejercicio 2:** contiene funciones para dibujar y gestionar los tickets.
- **Ejercicio 3:** proporciona `MemoriaLocal.set()` para guardar los tickets en `localStorage`.
- **Ejercicio 4:** descarga los tickets desde `tickets.json`, permite cancelar la petición y simula conexiones con distintos servidores.

**Idea clave del ejercicio:** el primer flujo descarga los tickets y permite cancelar la petición; el segundo utiliza `Promise.any()` para seleccionar el primer servidor que responde correctamente.