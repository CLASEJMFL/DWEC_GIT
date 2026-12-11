# Ejercicio 1: Lógica Pura y Procesamiento de Datos

**Archivo:** `apellido1_apellido2_nombre_ejercicio1.js`

Trabaja en memoria pura sin tocar el DOM, salvo para vincular el evento al botón de prueba.

## 1. Bucle tradicional

Implementa `analizarRendimiento(arrayTickets)` recorriendo los tickets mediante un bucle `for` clásico (prohibido usar `.reduce()` o `.forEach()` en esta función).

Debe calcular y devolver un objeto con las siguientes propiedades:

- **totalMinutos:** suma de los minutos de resolución de todos los tickets.
- **ticketMayorCoste:** objeto completo del ticket con mayor coste económico. El coste se calcula mediante la fórmula `(minutosResolucion / 60) * costeHora`.
- **ticketsSinResolver:** número de tickets que todavía siguen sin resolver, es decir, aquellos cuyo campo `resuelto === false`.

### Cómo funciona

En cada iteración del bucle:

1. Obtiene el ticket actual mediante `arrayTickets[i]`.
2. Suma `ticket.minutosResolucion` al total de minutos.
3. Calcula el coste económico con la fórmula `(minutosResolucion / 60) * costeHora`.
4. Compara ese coste con el mayor coste encontrado hasta el momento.
5. Si es el primer ticket o supera al anterior, guarda el ticket como el de mayor coste.
6. Si `ticket.resuelto === false`, incrementa el contador de tickets pendientes.

Al terminar, devuelve un objeto con las tres métricas calculadas.

## 2. Transformación funcional

Implementa `formatearTecnicosActivos(arrayTickets)` encadenando `.filter()` y `.map()` para devolver únicamente los tickets no resueltos.

Cada ticket debe transformarse en un string con el siguiente formato:

`"[CRITICA] ELENA TORRES - 2.00h"`

Para ello:

- **filter():** selecciona únicamente los tickets cuyo campo `resuelto === false`.
- **map():** transforma cada ticket pendiente en una cadena de texto.
- **trim():** elimina los espacios sobrantes al principio y al final del nombre del técnico.
- **toUpperCase():** convierte el nombre del técnico y la prioridad a mayúsculas.
- Se divide `minutosResolucion` entre 60 para convertir los minutos en horas.
- **toFixed(2):** muestra las horas con dos decimales.

## 3. Botón de prueba

Vincula el evento `click` de `#btn-metricas` para ejecutar ambas funciones y mostrar los resultados en consola mediante `console.table()`.

Al pulsar el botón:

1. Se solicita el archivo `tickets.json` mediante `fetch()`.
2. Se utiliza `await` para esperar a que termine la petición.
3. Se comprueba `respuesta.ok` para verificar que la respuesta HTTP sea correcta.
4. Si la respuesta no es correcta, se lanza un error mediante `throw`.
5. Se utiliza `respuesta.json()` para convertir el contenido recibido en datos JavaScript.
6. Se llama a `analizarRendimiento()` y a `formatearTecnicosActivos()`.
7. Se muestran los resultados mediante `console.table()`.
8. Si ocurre un error, `catch` lo muestra en la consola mediante `console.error()`.

## 4. Carga de datos con Fetch

Los datos de los tickets se obtienen desde el archivo `tickets.json` cuando se pulsa el botón de métricas.

Se utiliza `fetch("tickets.json")` para solicitar el archivo y recuperar los datos.

Los pasos son:

- `fetch()`: realiza la petición al archivo JSON.
- `respuesta.ok`: comprueba si la respuesta HTTP es correcta.
- `throw`: lanza un error si la respuesta no es correcta.
- `respuesta.json()`: convierte el contenido JSON en datos JavaScript.
- `async/await`: permite esperar a que termine la petición.
- `try/catch`: permite capturar y gestionar posibles errores.

## 5. Diferencia entre las dos funciones

- **analizarRendimiento():** calcula datos globales del conjunto de tickets y devuelve un objeto con las métricas.
- **formatearTecnicosActivos():** filtra los tickets pendientes y devuelve un array de textos preparados para mostrar.

## 6. Métodos y conceptos utilizados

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
| `return` | Devuelve el resultado de una función. |

## 7. Requisitos para ejecutarlo

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio1.js`.
- El HTML debe contener un elemento con el ID `btn-metricas`.
- El archivo `tickets.json` debe estar disponible en la ruta utilizada por `fetch()`.
- La función `analizarRendimiento()` debe utilizar obligatoriamente un bucle `for` clásico.
- No se permite utilizar `.reduce()` ni `.forEach()` dentro de `analizarRendimiento()`.
- La función `formatearTecnicosActivos()` debe utilizar `.filter()` y `.map()`.
- Los resultados deben mostrarse mediante `console.table()`.
- Es recomendable ejecutar el proyecto desde un servidor local, ya que las peticiones `fetch()` pueden no funcionar correctamente al abrir directamente el HTML como archivo.