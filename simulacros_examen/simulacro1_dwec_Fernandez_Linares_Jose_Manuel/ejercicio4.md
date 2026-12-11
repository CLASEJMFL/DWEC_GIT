# Ejercicio 4: Asincronía, Fetch y Concurrencia

**Archivo:** `apellido1_apellido2_nombre_ejercicio4.js`

## 1. Fetch local y control de estado HTTP

Al pulsar `#btn-sincronizar`, ejecuta una función asíncrona (`async/await`) que solicite el archivo `flota.json`.

La función debe realizar los siguientes pasos:

1. Crear un objeto `AbortController` para permitir cancelar la petición.
2. Mostrar el mensaje `Sincronizando telemetría de flota...` en el elemento `#visor-estado`.
3. Ejecutar `fetch("flota.json", { signal: controlador.signal })`.
4. Utilizar `await` para esperar a que termine la petición.
5. Comprobar obligatoriamente `if (!respuesta.ok)` y lanzar un error que incluya el código de estado HTTP.
6. Utilizar `respuesta.json()` para convertir los datos recibidos en JavaScript.
7. Actualizar el array compartido `listaVehiculos`.
8. Llamar a `renderizarFlota(listaVehiculos)` para actualizar las tarjetas.
9. Guardar los datos en `localStorage` mediante `AlmacenFlota.guardar()`.
10. Limpiar el mensaje de estado cuando la sincronización termine correctamente.

### Variable global controlador

Utiliza una variable global llamada `controlador` para almacenar el `AbortController` de la descarga actual.

De esta forma, se puede cancelar la petición desde otro evento.

### Gestión de errores con try...catch...finally

- **try:** contiene las operaciones que pueden producir errores.
- **catch:** captura y gestiona los errores de la petición.
- **finally:** se ejecuta tanto si la operación termina correctamente como si falla. Se utiliza para volver a poner `controlador` a `null`.

## 2. Cancelación con AbortController

Al pulsar `#btn-cancelar-sync`, cancela la descarga activa mediante `controlador.abort()`.

Para ello:

1. Crea el controlador mediante `new AbortController()`.
2. Pasa `controlador.signal` en las opciones de `fetch()`.
3. Comprueba que exista una sincronización activa antes de cancelarla.
4. Ejecuta `controlador.abort()` para cancelar la petición.

Cuando se cancela una petición, `fetch()` genera un error cuyo nombre es `AbortError`.

Dentro del bloque `catch`, comprueba el nombre del error para distinguir una cancelación de otros errores.

Si el error es `AbortError`, muestra en `#visor-estado` un mensaje indicando que la sincronización ha sido cancelada por el usuario.

## 3. Comprobación concurrente con Promise.allSettled

Al pulsar `#btn-ping-sensores`, ejecuta la función `comprobarSensores()` para lanzar tres promesas en paralelo mediante `Promise.allSettled()`.

Las tres operaciones son:

1. **Fetch de flota:** ejecuta `fetch("flota.json")`, comprueba que la respuesta HTTP sea correcta y convierte el resultado a JSON.
2. **Módulo GPS:** crea una promesa con `setTimeout()` de 600 ms que resuelva con el siguiente objeto:

   `{ subsistema: 'Módulo GPS', estado: 'OK' }`

3. **Pasarela de pagos:** crea una promesa que después de 300 ms se rechace con:

   `new Error('Fallo en pasarela de pagos')`

### Procesamiento de resultados

Utiliza `Promise.allSettled()` para esperar a que las tres promesas terminen, independientemente de que se resuelvan o se rechacen.

Recorre el array de resultados e imprime en consola un resumen indicando qué subsistemas respondieron correctamente (`fulfilled`) y cuáles fallaron (`rejected`).

Cada resultado contiene una propiedad `status`:

- `fulfilled`: la promesa se ha resuelto correctamente. Su resultado se encuentra en `value`.
- `rejected`: la promesa ha fallado. El motivo del error se encuentra en `reason`.

A diferencia de `Promise.all()`, `Promise.allSettled()` no termina anticipadamente cuando una de las promesas falla.

## 4. Promise, resolve y reject

Una promesa representa el resultado futuro de una operación asíncrona.

- `new Promise((resolve, reject) => ...)` crea una promesa.
- `resolve(valor)` indica que la operación ha terminado correctamente.
- `reject(error)` indica que la operación ha fallado.
- `setTimeout()` ejecuta una función después del tiempo indicado en milisegundos.

## 5. Eventos principales

El ejercicio tiene tres botones:

| Botón | Función |
|---|---|
| `btn-sincronizar` | Ejecuta `sincronizarFlota()` para descargar los vehículos. |
| `btn-cancelar-sync` | Cancela la petición si existe una sincronización activa. |
| `btn-ping-sensores` | Ejecuta `comprobarSensores()` para comprobar las tres operaciones asíncronas. |

Se utiliza `addEventListener("click", ...)` para registrar una función que se ejecuta cuando el usuario pulsa cada botón.

## 6. Conceptos que se trabajan

| Concepto | Para qué sirve |
|---|---|
| `async` | Declara una función asíncrona. |
| `await` | Espera el resultado de una promesa dentro de una función asíncrona. |
| `fetch()` | Realiza una petición HTTP. |
| `response.ok` | Comprueba si la respuesta HTTP ha sido correcta. |
| `response.json()` | Convierte la respuesta JSON en datos JavaScript. |
| `AbortController` | Permite cancelar una petición compatible. |
| `signal` | Conecta la petición con el controlador. |
| `abort()` | Solicita la cancelación de la petición. |
| `Promise.allSettled()` | Espera a que todas las promesas terminen, incluso si alguna falla. |
| `fulfilled` | Indica que una promesa se ha resuelto correctamente. |
| `rejected` | Indica que una promesa se ha rechazado. |
| `setTimeout()` | Ejecuta una función después de un tiempo. |
| `resolve()` | Resuelve una promesa correctamente. |
| `reject()` | Rechaza una promesa con un error. |
| `try/catch/finally` | Gestiona errores y permite ejecutar código final. |
| `addEventListener()` | Registra eventos en los elementos del DOM. |

## 7. Requisitos del proyecto

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio4.js`.
- Deben existir los botones `btn-sincronizar`, `btn-cancelar-sync` y `btn-ping-sensores`.
- Debe existir el elemento `visor-estado`.
- El archivo `flota.json` debe estar disponible en la ruta indicada.
- Debe existir una variable global llamada `listaVehiculos`.
- Debe existir una variable global llamada `controlador`.
- Deben estar definidas las funciones `sincronizarFlota()` y `comprobarSensores()`.
- Debe estar definida la función `renderizarFlota()`.
- Debe estar definido el objeto `AlmacenFlota` con su método `guardar()`.
- La sincronización debe utilizar `async/await`.
- Se debe comprobar el estado HTTP mediante `respuesta.ok`.
- La cancelación debe realizarse mediante `AbortController`.
- La comprobación de sensores debe utilizar `Promise.allSettled()`.
- La página debe ejecutarse desde un servidor local o web para poder cargar el archivo JSON mediante `fetch()`.