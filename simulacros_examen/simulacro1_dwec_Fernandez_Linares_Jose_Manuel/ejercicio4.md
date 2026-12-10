Ejercicio 4: Asincronía, Fetch y Concurrencia
Archivo: apellido1_apellido2_nombre_ejercicio4.js

Fetch local y control de estado HTTP: Al pulsar #btn-sincronizar , ejecuta una función asíncrona
( async/await ) que solicite 'flota.json' . Verifica obligatoriamente if (!respuesta.ok)
lanzando un error con el código de estado HTTP. 

Muestra 'Sincronizando telemetría de flota...' en #visor-estado mientras la petición esté en curso; al finalizar con éxito, limpia el
mensaje, renderiza las tarjetas y guarda en localStorage .

Cancelación con AbortController: Instancia un AbortController y pasa su signal en las opciones
de fetch() . 

Al pulsar #btn-cancelar-sync , aborta la descarga activa con abort() y captura en el
bloque catch el error AbortError para informar en #visor-estado de que la sincronización fue
cancelada por el usuario.

Comprobación concurrente con Promise.allSettled: Al pulsar #btn-ping-sensores , lanza 3
promesas en paralelo mediante Promise.allSettled() : 
    1) fetch('flota.json') parseado a JSON, 

    2) una promesa con setTimeout de 600 ms que resuelva con { subsistema: 'Módulo
    GPS', estado: 'OK' } , y 

    3) una promesa que tras 300 ms rechace con new Error('Fallo en pasarela de pagos') . 

Recorre el array de resultados e imprime en consola un resumen indicando qué subsistemas respondieron ( fulfilled ) y cuáles fallaron ( rejected ).


# Ejercicio 4 - Asincronía, Fetch y concurrencia

## 1. Objetivo

Este ejercicio trabaja con operaciones asíncronas en JavaScript. Permite sincronizar la flota desde un archivo JSON, cancelar una descarga y comprobar varios servicios al mismo tiempo.

## 2. Variable global `controlador`

`controlador` almacena el `AbortController` de la descarga actual. Se utiliza para poder cancelar la petición de `fetch()` desde otro evento.

## 3. Eventos principales

El ejercicio tiene tres botones:

- **`btn-sincronizar`**: ejecuta `sincronizarFlota()` para descargar los vehículos.
- **`btn-cancelar-sync`**: cancela la petición si existe una sincronización activa.
- **`btn-ping-sensores`**: ejecuta `comprobarSensores()` para comprobar las tres operaciones asíncronas.

`addEventListener("click", ...)` registra una función que se ejecuta cuando el usuario pulsa el botón.

## 4. Función `sincronizarFlota()`

Es una función asíncrona declarada con `async`.

1. Crea un objeto `AbortController`.
2. Muestra un mensaje en el elemento `visor-estado`.
3. Ejecuta `fetch("flota.json", { signal: controlador.signal })`.
4. `await` espera a que termine la petición.
5. Comprueba `respuesta.ok` para verificar que la respuesta HTTP sea correcta.
6. `respuesta.json()` convierte el contenido recibido en datos JavaScript.
7. Actualiza el array compartido `listaVehiculos`.
8. Llama a `renderizarFlota()` para actualizar las tarjetas.
9. Guarda los datos con `AlmacenFlota.guardar()`.

### Cancelación con `AbortController`

- `new AbortController()` crea el controlador.
- `controlador.signal` se pasa a `fetch()` para asociar la petición al controlador.
- `controlador.abort()` cancela la petición.

Si la petición se cancela, `fetch()` genera un error cuyo nombre es `AbortError`. El bloque `catch` permite distinguirlo de otros errores.

### `try`, `catch` y `finally`

- `try`: contiene las operaciones que pueden producir errores.
- `catch`: captura y gestiona los errores.
- `finally`: se ejecuta tanto si la operación termina correctamente como si falla. Aquí se vuelve a poner `controlador` a `null`.

## 5. Función `comprobarSensores()`

Esta función comprueba tres operaciones asíncronas mediante `Promise.allSettled()`.

### Las tres promesas

1. **Fetch de flota:** solicita `flota.json`, comprueba la respuesta HTTP y convierte el resultado a JSON.
2. **Módulo GPS:** utiliza una promesa que se resuelve después de 600 milisegundos con el estado `OK`.
3. **Pasarela de pagos:** utiliza una promesa que se rechaza después de 300 milisegundos con un error.

### `Promise.allSettled()`

Ejecuta todas las promesas en paralelo y espera a que todas terminen, independientemente de que se resuelvan o se rechacen.

Cada resultado tiene una propiedad `status`:

- `fulfilled`: la promesa se ha resuelto correctamente. Su resultado está en `value`.
- `rejected`: la promesa ha fallado. El motivo está en `reason`.

A diferencia de `Promise.all()`, `Promise.allSettled()` no termina anticipadamente cuando una de las promesas falla.

## 6. `Promise`, `resolve` y `reject`

Una promesa representa el resultado futuro de una operación asíncrona.

- `new Promise((resolve, reject) => ...)` crea una promesa.
- `resolve(valor)` indica que la operación ha terminado correctamente.
- `reject(error)` indica que la operación ha fallado.
- `setTimeout()` ejecuta una función después del tiempo indicado en milisegundos.

## 7. Conceptos que debes recordar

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
| `fulfilled` | Indica que una promesa se ha resuelto. |
| `rejected` | Indica que una promesa se ha rechazado. |
| `setTimeout()` | Ejecuta una función después de un tiempo. |
| `try/catch/finally` | Gestiona errores y permite ejecutar código final. |

## 8. Requisitos del proyecto

- Deben existir los botones `btn-sincronizar`, `btn-cancelar-sync` y `btn-ping-sensores`.
- Debe existir el elemento `visor-estado`.
- El archivo `flota.json` debe estar disponible en la ruta indicada.
- Deben estar definidas las variables y funciones compartidas `listaVehiculos`, `renderizarFlota()` y `AlmacenFlota.guardar()`.
- La página debe ejecutarse desde un servidor local o web para poder cargar el archivo JSON mediante `fetch()`.
