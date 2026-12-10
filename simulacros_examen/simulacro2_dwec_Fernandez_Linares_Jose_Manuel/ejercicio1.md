Ejercicio 1: Lógica Pura y Procesamiento de Datos
Archivo: apellido1_apellido2_nombre_ejercicio1.js · Trabaja en memoria pura sin tocar el DOM.

Bucle tradicional: Implementa analizarRendimiento(arrayTickets) recorriendo los tickets
mediante un bucle for clásico (prohibido usar .reduce() o .forEach() en esta función). 

Calcula y devuelve un objeto con: el total de minutos invertidos en todos los tickets, el objeto completo del
ticket con mayor coste económico ( (minutosResolucion / 60) * costeHora ) y el número de
tickets que aún siguen sin resolver ( resuelto === false ).

Transformación funcional: Implementa formatearTecnicosActivos(arrayTickets) encadenando
.filter() y .map() para devolver únicamente los tickets no resueltos, eliminando espacios
sobrantes del nombre con .trim() , pasando texto a mayúsculas y devolviendo strings con el
formato: "[CRITICA] ELENA TORRES - 2.00h" .
Botón de prueba: Vincula el evento click de #btn-metricas para ejecutar ambas funciones y
mostrar los resultados en consola ( console.table ).

# Ejercicio 1 - Algoritmia y arrays

## ¿Qué hace este ejercicio?

Este ejercicio trabaja con un array de tickets para calcular métricas de rendimiento y obtener un listado formateado de los técnicos que tienen tickets pendientes. Los datos se cargan desde el archivo `tickets.json` cuando se pulsa el botón de métricas.

## 1. MAIN: evento del botón

Primero se selecciona el botón `btn-metricas` del HTML y se añade un evento `click`.

Cuando se pulsa:

1. Se solicita el archivo `tickets.json` mediante `fetch()`.
2. `await` espera a que termine la petición.
3. Se comprueba `respuesta.ok` para verificar que la respuesta HTTP sea correcta.
4. Si la respuesta no es correcta, se lanza un error con `throw`.
5. `respuesta.json()` convierte el contenido recibido en datos JavaScript.
6. Se llama a `analizarRendimiento()` y a `formatearTecnicosActivos()`.
7. Se muestran los resultados mediante `console.table()`.
8. Si ocurre un error, `catch` lo muestra en la consola.

## 2. Función `analizarRendimiento(arrayTickets)`

Esta función recibe el array de tickets y devuelve un objeto con tres resultados:

- `totalMinutos`: suma de los minutos de resolución de todos los tickets.
- `ticketMayorCoste`: objeto del ticket con el coste económico más alto.
- `ticketsSinResolver`: cantidad de tickets cuyo campo `resuelto` es `false`.

### Cómo funciona

La función utiliza un bucle `for` clásico para recorrer el array, tal como exige el ejercicio.

En cada iteración:

1. Obtiene el ticket actual mediante `arrayTickets[i]`.
2. Suma `ticket.minutosResolucion` al total.
3. Calcula el coste con la fórmula `(minutosResolucion / 60) * costeHora`.
4. Compara ese coste con el mayor coste encontrado hasta el momento.
5. Si es el primero o supera al anterior, guarda el ticket como el de mayor coste.
6. Si `ticket.resuelto === false`, incrementa el contador de tickets pendientes.

Al terminar, devuelve un objeto con las tres métricas.

## 3. Función `formatearTecnicosActivos(arrayTickets)`

Esta función devuelve un array de cadenas de texto, pero solo incluye los tickets que todavía no están resueltos.

Utiliza dos métodos encadenados:

### `filter()`

Selecciona los tickets que cumplen `ticket.resuelto === false`.

### `map()`

Transforma cada ticket pendiente en una cadena con este formato:

`[PRIORIDAD] TECNICO - 0.00h`

Dentro de `map()`:

- `trim()` elimina los espacios sobrantes del nombre del técnico.
- `toUpperCase()` convierte el nombre y la prioridad a mayúsculas.
- Se divide el número de minutos entre 60 para convertirlos en horas.
- `toFixed(2)` muestra las horas con dos decimales.

## 4. Métodos y conceptos utilizados

| Elemento | Función |
|---|---|
| `for` | Recorre el array utilizando un índice. |
| `fetch()` | Solicita el archivo `tickets.json`. |
| `async/await` | Permite esperar el resultado de operaciones asíncronas. |
| `respuesta.ok` | Indica si la respuesta HTTP tiene un estado correcto. |
| `throw` | Lanza un error cuando la respuesta no es correcta. |
| `try/catch` | Permite capturar y gestionar errores. |
| `response.json()` | Convierte la respuesta JSON en datos JavaScript. |
| `filter()` | Selecciona los tickets que cumplen una condición. |
| `map()` | Transforma los elementos de un array. |
| `trim()` | Elimina espacios al principio y al final. |
| `toUpperCase()` | Convierte un texto a mayúsculas. |
| `toFixed(2)` | Representa un número con dos decimales. |
| `console.table()` | Muestra los resultados en formato de tabla en la consola. |

## 5. Diferencia entre las dos funciones

- `analizarRendimiento()` calcula datos globales del conjunto de tickets y devuelve un objeto.
- `formatearTecnicosActivos()` filtra los tickets pendientes y devuelve un array de textos preparados para mostrar.

## 6. Requisitos para ejecutarlo

El HTML debe contener un elemento con el ID `btn-metricas`, y el archivo `tickets.json` debe estar disponible en la ruta utilizada por `fetch()`. Es recomendable ejecutar el proyecto desde un servidor local, ya que las peticiones `fetch()` pueden no funcionar correctamente al abrir directamente el HTML como archivo.
