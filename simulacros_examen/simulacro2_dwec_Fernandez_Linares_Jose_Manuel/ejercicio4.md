Ejercicio 4: Fetch, Cancelación y Concurrencia
Archivo: apellido1_apellido2_nombre_ejercicio4.js
Fetch local y control HTTP: Al pulsar #btn-cargar-tickets , ejecuta una función asíncrona
( async/await ) que solicite 'tickets.json' . Comprueba if (!respuesta.ok) lanzando un error
con el código HTTP. Informa en #log-red mientras la descarga esté pendiente; al completarse, limpia
el aviso, pinta la lista y guarda en localStorage .
Cancelación con AbortController: Emplea un AbortController pasando su signal al fetch() . Al
pulsar #btn-abortar-tickets , cancela la petición en curso con abort() y captura en el catch el
error AbortError para mostrar un aviso controlado en #log-red .
Redundancia con Promise.any: Al pulsar #btn-servidor-rapido , ejecuta Promise.any() con 3
promesas simulando nodos espejo: 1) una promesa que rechace inmediatamente con new
Error('Nodo Europa caído') , 2) una promesa con setTimeout de 900 ms que resuelva con
'Conectado a Nodo América (900ms)' , y 3) una promesa con setTimeout de 400 ms que
resuelva con 'Conectado a Nodo Asia (400ms)' . Muestra en #log-red la respuesta del primer
servidor disponible (y captura AggregateError en caso de fallo total).

# Ejercicio 4: asincronía, Fetch y concurrencia

## ¿Qué hace este ejercicio?

El programa trabaja con tres botones:

1.  **Cargar tickets:** descarga los datos del archivo `tickets.json`,
    comprueba que la respuesta sea correcta, convierte los datos a JSON,
    los muestra y los guarda en LocalStorage.
2.  **Abortar tickets:** cancela la petición Fetch que esté en curso.
3.  **Servidor rápido:** simula conexiones con tres servidores y muestra
    el primero que responde correctamente.

El código utiliza `async/await`, `fetch`, `AbortController`,
`try/catch/finally`, promesas y `Promise.any()`.

## 1. Variable global: `controlador`

``` js
let controlador = null;
```

Guarda el objeto `AbortController` de la petición activa.

-   Si vale `null`, no hay una petición que podamos cancelar.
-   Si contiene un controlador, el botón de cancelar puede utilizarlo.
-   Se declara fuera de las funciones para que ambos botones puedan
    acceder a la misma variable.

## 2. Selección de elementos del DOM

Con `document.getElementById()` obtenemos los tres botones y el elemento
`log-red`.

Este último se utiliza para mostrar mensajes como «Descargando
tickets...» o «Petición cancelada».

## 3. MAIN: eventos de los botones

`addEventListener("click", ...)` ejecuta una función cuando el usuario
pulsa un botón.

-   El botón de cargar llama a `cargarTickets()`.
-   El botón de cancelar comprueba si hay un controlador y, si existe,
    ejecuta `abort()`.
-   El botón de servidor rápido llama a `buscarServidorRapido()`.

El MAIN conecta las acciones del usuario con las funciones que realizan
el trabajo.

## 4. Función `cargarTickets()`

Se declara con `async` porque utiliza operaciones asíncronas y `await`.

### Paso 1: crear el controlador

``` js
controlador = new AbortController();
```

Crea un controlador que permitirá cancelar la petición.

### Paso 2: realizar el Fetch

``` js
const respuesta = await fetch("tickets.json", {
    signal: controlador.signal
});
```

`fetch()` solicita el archivo. La propiedad `signal` conecta la petición
con el controlador.

`await` espera la respuesta antes de continuar dentro de esta función,
sin bloquear el resto de la página.

### Paso 3: comprobar el estado HTTP

``` js
if (!respuesta.ok) {
    throw new Error("Error HTTP: " + respuesta.status);
}
```

`respuesta.ok` es verdadero cuando el estado HTTP está entre 200 y 299.
Si no lo está, `throw` lanza un error para que lo capture `catch`.

### Paso 4: convertir la respuesta a JSON

``` js
const datosTickets = await respuesta.json();
```

Convierte el contenido recibido en datos JavaScript. `json()` también
devuelve una promesa, por eso lleva `await`.

### Paso 5: mostrar y guardar los datos

``` js
dibujarCola(datosTickets);
MemoriaLocal.set("helpdesk_cola", datosTickets);
```

-   `dibujarCola()` muestra los tickets en la interfaz.
-   `MemoriaLocal.set()` guarda los datos con la clave `helpdesk_cola`.

Estas dos funciones deben estar definidas en otra parte del proyecto.

### Paso 6: gestionar errores

`catch` recibe los errores producidos durante la petición o el
procesamiento.

-   Si `error.name` es `"AbortError"`, la petición se ha cancelado.
-   Si es otro error, se muestra el mensaje y se escribe el error en
    consola.

### Paso 7: liberar el controlador

``` js
finally {
    controlador = null;
}
```

`finally` se ejecuta tanto si la operación termina correctamente como si
falla o se cancela. Se vuelve a poner el controlador a `null`.

## 5. Función `buscarServidorRapido()`: Promise.any()

Esta función simula tres servidores:

  Servidor   Resultado                     Tiempo
  ---------- ------------------------ -----------
  Europa     Rechaza la promesa         Inmediato
  América    Resuelve correctamente        900 ms
  Asia       Resuelve correctamente        400 ms

### ¿Qué hace `Promise.any()`?

``` js
const resultado = await Promise.any([promesa1, promesa2, promesa3]);
```

Devuelve el resultado de la primera promesa que se resuelve
correctamente.

No se detiene porque una promesa falle: sigue esperando a que alguna de
las otras se resuelva.

En este ejemplo, el resultado esperado es:

``` text
Conectado a Nodo Asia (400ms)
```

Esto ocurre porque Europa falla y Asia responde antes que América.

### `resolve()` y `reject()`

-   `resolve(valor)`: indica que una promesa se ha completado
    correctamente.
-   `reject(error)`: indica que una promesa ha fallado.

### `setTimeout()`

``` js
setTimeout(function () {
    resolve("Conectado a Nodo Asia (400ms)");
}, 400);
```

Ejecuta la función después del tiempo indicado. Aquí simula el tiempo
que tarda el servidor en responder.

### Gestionar el fallo total

Si todas las promesas se rechazan, `Promise.any()` lanza un
`AggregateError`.

``` js
if (error instanceof AggregateError) {
    // Todas las promesas han fallado.
}
```

En ese caso se muestra que todos los servidores están caídos.
`error.errors` permite consultar los errores individuales.

## 6. Conceptos que debes memorizar

  -----------------------------------------------------------------------
  Concepto                            Para qué sirve
  ----------------------------------- -----------------------------------
  `async`                             Declara una función asíncrona.

  `await`                             Espera el resultado de una promesa
                                      dentro de una función asíncrona.

  `fetch()`                           Realiza una petición HTTP.

  `respuesta.ok`                      Comprueba si el estado HTTP es
                                      satisfactorio.

  `respuesta.json()`                  Convierte la respuesta a datos
                                      JSON.

  `AbortController`                   Crea un controlador para cancelar
                                      operaciones compatibles.

  `signal`                            Conecta la petición con el
                                      controlador.

  `abort()`                           Solicita la cancelación de la
                                      petición.

  `try`                               Contiene el código que puede
                                      producir un error.

  `catch`                             Captura y gestiona errores.

  `finally`                           Se ejecuta al terminar, haya error
                                      o no.

  `Promise.any()`                     Devuelve la primera promesa que se
                                      cumple correctamente.

  `resolve()`                         Cumple una promesa.

  `reject()`                          Rechaza una promesa.

  `AggregateError`                    Error que `Promise.any()` lanza si
                                      todas las promesas fallan.
  -----------------------------------------------------------------------

## 7. Diferencia importante: Promise.any() y Promise.allSettled()

-   `Promise.any()` busca la primera promesa que se cumpla
    correctamente.
-   `Promise.allSettled()` espera a que todas terminen y devuelve el
    resultado individual de cada una, tanto si se cumplen como si se
    rechazan.

**Idea clave del ejercicio:** el primer flujo descarga y permite
cancelar tickets; el segundo compara conexiones simuladas y selecciona
el primer servidor que responde correctamente.
