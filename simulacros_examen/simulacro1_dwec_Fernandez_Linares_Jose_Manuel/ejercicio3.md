# Ejercicio 3: Persistencia en Almacenamiento Web

**Archivo:** `apellido1_apellido2_nombre_ejercicio3.js`

## 1. Servicio seguro con try...catch

Implementa el objeto `AlmacenFlota` con los métodos `guardar(clave, valor)` y `obtener(clave)` utilizando `JSON.stringify()` y `JSON.parse()`.

El objetivo es guardar y recuperar información de la flota de vehículos mediante el almacenamiento local del navegador (`localStorage`).

### Método `guardar(clave, valor)`

Guarda información en el almacenamiento local del navegador.

1. Recibe una clave y un valor.
2. `JSON.stringify(valor)` convierte el dato JavaScript en una cadena JSON.
3. `localStorage.setItem(clave, datos)` guarda la cadena asociada a esa clave.
4. Utiliza `try...catch` para capturar posibles errores, por ejemplo, si el navegador no permite guardar los datos.

### Método `obtener(clave)`

Recupera información del almacenamiento local.

1. `localStorage.getItem(clave)` busca el dato asociado a la clave.
2. Si no existe, devuelve `null`.
3. `JSON.parse(datos)` convierte la cadena JSON recuperada en un dato JavaScript.
4. Envuelve la lectura en un bloque `try...catch` para capturar errores de sintaxis ante datos corruptos sin detener la ejecución.
5. Si ocurre un error al leer o interpretar los datos, `catch` lo captura y devuelve `null`.

## 2. Diferencia entre JSON.stringify() y JSON.parse()

Se necesitan ambos métodos porque `localStorage` almacena los valores como cadenas de texto.

| Método | Función |
|---|---|
| `JSON.stringify()` | Convierte un objeto o array JavaScript en una cadena JSON. |
| `JSON.parse()` | Convierte una cadena JSON en un objeto o array JavaScript. |

## 3. Sincronización bidireccional en localStorage

Guarda el array de vehículos bajo la clave `'dwec_flota_ev'` cada vez que se descarguen datos o se cambie el estado de disponibilidad de un vehículo.

Para ello:

- Utiliza `AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos)` para guardar los cambios.
- Cuando se descarguen los datos de la flota, guarda el array en `localStorage`.
- Cuando se alterne la disponibilidad de un vehículo, vuelve a guardar el array actualizado.

### Recuperar los datos al cargar la página

Utiliza el evento `DOMContentLoaded`, que se ejecuta cuando el documento HTML ya se ha cargado y se puede manipular el DOM.

Dentro del evento:

1. Llama a `AlmacenFlota.obtener("dwec_flota_ev")` para recuperar la flota guardada.
2. Utiliza `Array.isArray(datosGuardados)` para comprobar que el dato recuperado sea un array.
3. Si es un array, asígnalo a la variable global `listaVehiculos`.
4. Si no hay datos válidos, conserva o inicializa la lista vacía.
5. Llama a `renderizarFlota(listaVehiculos)` para mostrar los vehículos en la página.

## 4. Auditoría de sesión en sessionStorage

Mantén un contador numérico bajo la clave `'cambiosSesion'` en `sessionStorage`.

Este contador debe incrementarse en 1 cada vez que el usuario alterne el estado de disponibilidad de un vehículo durante la sesión actual.

Para ello:

1. Recupera el contador mediante `sessionStorage.getItem("cambiosSesion")`.
2. Convierte el valor recuperado a número.
3. Incrementa el contador en 1 cada vez que se cambie la disponibilidad de un vehículo.
4. Guarda el nuevo valor mediante `sessionStorage.setItem("cambiosSesion", contador)`.

A diferencia de `localStorage`, `sessionStorage` mantiene los datos durante la sesión de una pestaña y desaparecen al finalizarla.

## 5. Conceptos que se trabajan

| Concepto | Para qué sirve |
|---|---|
| `localStorage.setItem()` | Guarda un valor asociado a una clave. |
| `localStorage.getItem()` | Recupera un valor mediante su clave. |
| `sessionStorage.setItem()` | Guarda un valor durante la sesión. |
| `sessionStorage.getItem()` | Recupera un valor de la sesión actual. |
| `JSON.stringify()` | Convierte datos JavaScript en texto JSON. |
| `JSON.parse()` | Convierte texto JSON en datos JavaScript. |
| `try/catch` | Captura errores para evitar que interrumpan la aplicación. |
| `Array.isArray()` | Comprueba si un valor es un array. |
| `DOMContentLoaded` | Espera a que el HTML esté cargado para ejecutar el código. |
| `return` | Devuelve un resultado desde una función. |
| `Number()` | Convierte un valor en número. |

## 6. Diferencia entre localStorage y sessionStorage

- **localStorage:** conserva los datos aunque se cierre el navegador o se actualice la página.
- **sessionStorage:** mantiene los datos durante la sesión de una pestaña y desaparecen al finalizarla.

## 7. Requisitos del proyecto

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio3.js`.
- Debe existir una variable global llamada `listaVehiculos`.
- Debe estar definido el objeto `AlmacenFlota`.
- El objeto debe contener los métodos `guardar(clave, valor)` y `obtener(clave)`.
- Se debe utilizar `JSON.stringify()` para guardar los datos y `JSON.parse()` para recuperarlos.
- La lectura debe estar protegida mediante `try...catch`.
- La flota debe guardarse bajo la clave `dwec_flota_ev`.
- Los datos deben recuperarse al cargar la página mediante `DOMContentLoaded`.
- Debe estar definida la función `renderizarFlota()`.
- Se debe guardar la flota cuando se descarguen datos o se cambie la disponibilidad de un vehículo.
- Se debe mantener el contador `cambiosSesion` en `sessionStorage`.
- El código debe ejecutarse después de que se haya cargado el HTML para poder utilizar el DOM.