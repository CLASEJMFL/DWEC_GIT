Ejercicio 3: Persistencia en Almacenamiento Web
Archivo: apellido1_apellido2_nombre_ejercicio3.js

Servicio seguro con try...catch: Implementa el objeto AlmacenFlota con los métodos
guardar(clave, valor) y obtener(clave) usando JSON.stringify() y JSON.parse() .

Envuelve la lectura en un bloque try...catch para capturar errores de sintaxis ante datos corruptos
sin detener la ejecución.

Módulo: Desarrollo Web en Entorno Cliente (2o DAW) · Simulacro de Examen 1 Página 3 de 4

3.0 Puntos

Sincronización bidireccional en localStorage: Guarda el array de vehículos bajo la clave
'dwec_flota_ev' cada vez que se descarguen datos o se cambie el estado de disponibilidad de un
vehículo. Al cargarse el documento ( DOMContentLoaded ), comprueba si existen datos previos en
localStorage y, de haberlos, recupéralos y llama a renderizarFlota() .
Auditoría de sesión en sessionStorage: Mantén un contador numérico bajo la clave
'cambiosSesion' en sessionStorage que se incremente en 1 cada vez que el usuario alterne el
estado de disponibilidad de un vehículo durante la sesión actual.

# Ejercicio 3 - Almacenamiento web

## 1. Objetivo

Este ejercicio permite guardar y recuperar la información de la flota de vehículos utilizando `localStorage`. Así, los datos pueden mantenerse aunque se cierre o se actualice la página.

## 2. Objeto `AlmacenFlota`

Se crea un objeto llamado `AlmacenFlota` que contiene dos métodos: `guardar()` y `obtener()`.

### Método `guardar(clave, valor)`

Guarda información en el almacenamiento local del navegador.

1. Recibe una clave y un valor.
2. `JSON.stringify(valor)` convierte el dato JavaScript en una cadena JSON.
3. `localStorage.setItem(clave, datos)` guarda la cadena asociada a esa clave.
4. `try/catch` permite capturar errores, por ejemplo, si el navegador no permite guardar los datos.

### Método `obtener(clave)`

Recupera información del almacenamiento local.

1. `localStorage.getItem(clave)` busca el dato asociado a la clave.
2. Si no existe, devuelve `null`.
3. `JSON.parse(datos)` convierte la cadena JSON recuperada en un dato JavaScript.
4. Si ocurre un error al leer o interpretar los datos, `catch` lo captura y devuelve `null`.

## 3. Diferencia entre `JSON.stringify()` y `JSON.parse()`

| Método | Función |
|---|---|
| `JSON.stringify()` | Convierte un objeto o array JavaScript en una cadena JSON. |
| `JSON.parse()` | Convierte una cadena JSON en un objeto o array JavaScript. |

Se necesitan ambos porque `localStorage` almacena los valores como cadenas de texto.

## 4. Recuperar los datos al cargar la página

El evento `DOMContentLoaded` se ejecuta cuando el documento HTML ya se ha cargado y se puede manipular el DOM.

Dentro del evento:

1. Se llama a `AlmacenFlota.obtener("dwec_flota_ev")` para recuperar la flota guardada.
2. `Array.isArray(datosGuardados)` comprueba que el dato recuperado sea un array.
3. Si es un array, se asigna a la variable global `listaVehiculos`.
4. Si no hay datos válidos, se muestra un mensaje en la consola.
5. Se llama a `renderizarFlota(listaVehiculos)` para mostrar los vehículos en la página.

## 5. Conceptos que debes recordar

| Concepto | Para qué sirve |
|---|---|
| `localStorage.setItem()` | Guarda un valor asociado a una clave. |
| `localStorage.getItem()` | Recupera un valor mediante su clave. |
| `JSON.stringify()` | Convierte datos JavaScript en texto JSON. |
| `JSON.parse()` | Convierte texto JSON en datos JavaScript. |
| `try/catch` | Captura errores para evitar que interrumpan la aplicación. |
| `Array.isArray()` | Comprueba si un valor es un array. |
| `DOMContentLoaded` | Espera a que el HTML esté cargado para ejecutar el código. |
| `return` | Devuelve un resultado desde una función. |

## 6. Diferencia entre `localStorage` y `sessionStorage`

- `localStorage` conserva los datos aunque se cierre el navegador.
- `sessionStorage` mantiene los datos durante la sesión de una pestaña y desaparecen al finalizarla.

## 7. Requisitos del proyecto

- Debe existir una variable global llamada `listaVehiculos`.
- Debe estar definida la función `renderizarFlota()`.
- El resto de ejercicios debe utilizar la misma clave, `dwec_flota_ev`, para guardar y recuperar la flota.
- El código debe ejecutarse después de que se haya cargado el HTML para poder utilizar el DOM.
