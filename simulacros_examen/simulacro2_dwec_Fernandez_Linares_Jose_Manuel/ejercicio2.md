# Ejercicio 2: DOM, Eventos y Selección de RegEx

**Archivo:** `apellido1_apellido2_nombre_ejercicio2.js`

## 1. Validación de formulario

Asigna la expresión regular correcta del banco a cada propiedad en `const VALIDACIONES = { codigo, ip, hora }`.

Los patrones deben validar los siguientes campos:

- **Código:** exige el prefijo literal `INC-` seguido de exactamente 3 dígitos. Se utiliza `/^INC-\d{3}$/`.
- **IP:** exige 4 bloques numéricos separados por puntos. Se utiliza `/^(\d{1,3}\.){3}\d{1,3}$/`. Además, se debe comprobar que cada bloque esté entre 0 y 255.
- **Hora:** exige un formato válido de 24 horas, desde `00:00` hasta `23:59`. Se utiliza `/^([01]\d|2[0-3]):[0-5]\d$/`.

### Envío del formulario

Intercepta el evento `submit` de `#form-ticket` utilizando `e.preventDefault()` para evitar que el formulario recargue la página.

Los pasos que debe realizar son:

1. Obtener los valores de los campos del formulario mediante `getElementById()`.
2. Utilizar `trim()` para eliminar los espacios al principio y al final.
3. Comprobar cada valor mediante `test()` utilizando su expresión regular.
4. En el caso de la IP, utilizar `split(".")` para separar los bloques y `every()` para comprobar que todos estén entre 0 y 255.
5. Marcar los inputs con las clases `err-border` o `ok-border` según sean incorrectos o correctos.
6. Guardar los errores detectados en un array.
7. Utilizar `join(" ")` para convertir los errores en un texto.
8. Mostrar los errores en el elemento `#errores-form`.

## 2. Renderizado sin reflows

Crea la función `dibujarCola(arrayTickets)` para insertar elementos `<li>` dentro de `#lista-tickets` mediante `createDocumentFragment()` o `createElement()`.

Se debe realizar una única operación de inserción en el DOM, quedando prohibido utilizar `innerHTML +=` dentro de un bucle.

### Cómo funciona

1. Actualiza el array global `tickets`.
2. Crea un `DocumentFragment` para preparar los elementos antes de insertarlos en el documento.
3. Recorre los tickets mediante `forEach()`.
4. Crea un elemento `li` para cada ticket.
5. Añade una clase según la prioridad del ticket:
   - `prio-critica`
   - `prio-alta`
   - `prio-media`
   - `prio-baja`
6. Si el ticket tiene `resuelto === true`, añade la clase `ticket-cerrado`.
7. Crea un `span` con la información del ticket, como el código, el técnico y la prioridad.
8. Crea un botón para cerrar el ticket y guarda su código en `dataset.cod`.
9. Inserta todos los elementos en la lista mediante `replaceChildren()`.
10. Llama a `actualizarCostePendiente()`.

El botón debe tener el siguiente formato:

`<button class="btn-cerrar" data-cod="${t.codigo}">Cerrar</button>`

Se debe utilizar `textContent` para introducir texto sin interpretarlo como HTML.

## 3. Delegación de eventos y cálculo con reduce()

Registra un único evento `click` en `#lista-tickets` utilizando delegación de eventos.

Dentro del evento utiliza `e.target.closest('.btn-cerrar')` para identificar si se ha pulsado un botón de cerrar.

Los pasos que debe realizar son:

1. Recuperar el código del ticket mediante `dataset.cod`.
2. Buscar el ticket correspondiente en el array utilizando `find()`.
3. Comprobar que el ticket todavía no esté resuelto.
4. Marcarlo como resuelto modificando su propiedad `resuelto`.
5. Añadir la clase `ticket-cerrado` al elemento `li`.
6. Actualizar el botón para indicar que el ticket está cerrado y desactivar su uso.
7. Recalcular el coste pendiente mediante `actualizarCostePendiente()`.
8. Guardar el array actualizado mediante `MemoriaLocal.set()`.
9. Guardar la hora de la última acción en `sessionStorage`.

### Función actualizarCostePendiente()

Calcula el coste económico total de los tickets que todavía están abiertos utilizando `.reduce()`.

- Los tickets resueltos no se suman.
- Los tickets pendientes se identifican mediante `!ticket.resuelto`.
- El coste de cada ticket se calcula con `(minutosResolucion / 60) * costeHora`.
- `toFixed(2)` muestra el resultado con dos decimales.

El resultado se muestra en el elemento `#coste-pendiente`.

## 4. Expresiones regulares

| Validación | Expresión regular | Qué comprueba |
|---|---|---|
| Código | `/^INC-\d{3}$/` | Prefijo `INC-` seguido de tres cifras. |
| IP | `/^(\d{1,3}\.){3}\d{1,3}$/` | Cuatro bloques de entre una y tres cifras separados por puntos. |
| Hora | `/^([01]\d\|2[0-3]):[0-5]\d$/` | Hora válida en formato de 24 horas. |

La expresión regular de la IP comprueba inicialmente la estructura. Después, el código debe comprobar que cada bloque esté dentro del rango de 0 a 255.

## 5. Datos y elementos del DOM

- **tickets:** array que contiene los tickets que se muestran en pantalla.
- **VALIDACIONES:** objeto que almacena las expresiones regulares para validar el código, la IP y la hora.
- **getElementById():** obtiene del HTML los elementos con los que trabaja el JavaScript.

## 6. Métodos y conceptos principales

| Elemento | Función |
|---|---|
| `addEventListener()` | Asocia una función a un evento. |
| `preventDefault()` | Evita el comportamiento predeterminado del formulario. |
| `RegExp.test()` | Comprueba si un texto cumple una expresión regular. |
| `trim()` | Elimina espacios al inicio y al final. |
| `split()` | Divide una cadena en partes. |
| `every()` | Comprueba si todos los elementos cumplen una condición. |
| `forEach()` | Recorre los elementos de un array. |
| `find()` | Busca el primer elemento que cumple una condición. |
| `reduce()` | Acumula un resultado recorriendo un array. |
| `closest()` | Busca el elemento más cercano que coincide con un selector. |
| `DocumentFragment` | Permite preparar varios nodos antes de insertarlos en el DOM. |
| `replaceChildren()` | Sustituye los hijos de un elemento. |
| `textContent` | Introduce texto sin interpretarlo como HTML. |
| `localStorage` | Guarda datos que permanecen entre sesiones. |
| `sessionStorage` | Guarda datos durante la sesión de la pestaña. |

## 7. Dependencias de otros ejercicios

Este código utiliza `MemoriaLocal.set()` del ejercicio 3 para guardar los tickets actualizados.

También presupone que los tickets se cargan desde otra parte del proyecto y se muestran llamando a `dibujarCola()`.

## 8. Requisitos del proyecto

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio2.js`.
- Debe existir el formulario con ID `form-ticket`.
- Debe existir el elemento `errores-form`.
- Debe existir el contenedor `lista-tickets`.
- Debe existir el elemento `coste-pendiente`.
- Debe existir el array global `tickets`.
- Debe estar definido el objeto `VALIDACIONES`.
- La función `dibujarCola()` debe utilizar `createDocumentFragment()` o `createElement()`.
- No se permite utilizar `innerHTML +=` dentro de un bucle.
- La delegación de eventos debe realizarse desde `lista-tickets`.
- El cálculo del coste pendiente debe utilizar `.reduce()`.
- Los tickets actualizados deben guardarse mediante `MemoriaLocal.set()`.