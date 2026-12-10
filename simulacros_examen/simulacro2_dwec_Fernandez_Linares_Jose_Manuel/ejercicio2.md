Ejercicio 2: DOM, Eventos y Selección de RegEx
Archivo: apellido1_apellido2_nombre_ejercicio2.js
Validación de formulario: Asigna la expresión regular correcta del banco a cada propiedad en const
VALIDACIONES = { codigo, ip, hora } . Código exige el prefijo literal INC- seguido de 3 dígitos;
IP exige 4 bloques numéricos separados por puntos; y Hora exige formato 24 horas válido ( 00:00 a
23:59 ). Intercepta el submit de #form-ticket con e.preventDefault() , marca los inputs con
.err-border o .ok-border y lista los errores detectados en #errores-form .
Renderizado sin reflows: Crea dibujarCola(arrayTickets) para insertar elementos <li> dentro
de #lista-tickets mediante createDocumentFragment() o createElement() en una única
operación sobre el DOM (prohibido usar innerHTML += en bucle). Aplica las clases prio-critica ,
prio-alta , prio-media o prio-baja según la prioridad, añade ticket-cerrado si resuelto

=== true e incorpora el botón: <button class="btn-cerrar" data-
cod="${t.codigo}">Cerrar</button> .

Delegación de eventos y cálculo con .reduce(): Registra un único evento click en #lista-tickets
usando e.target.closest('.btn-cerrar') para marcar el ticket como resuelto en el array, añadir
la clase ticket-cerrado al <li> y actualizar #coste-pendiente sumando con .reduce()
exclusivamente el coste de los tickets abiertos ( !resuelto ).

# Ejercicio 2 - DOM, eventos y Regex

## ¿Qué hace este ejercicio?

Este ejercicio gestiona una lista de tickets de incidencias. Valida los datos introducidos en un formulario, muestra los tickets en la página, permite cerrarlos y calcula el coste económico de los que siguen pendientes.

## 1. Datos y elementos del DOM

- `tickets`: array que contiene los tickets que se muestran en pantalla.
- `VALIDACIONES`: objeto que almacena las expresiones regulares para validar el código, la IP y la hora.
- `getElementById()`: obtiene del HTML los elementos con los que trabaja el JavaScript.

## 2. Expresiones regulares

| Validación | Expresión regular | Qué comprueba |
|---|---|---|
| Código | `/^INC-\d{3}$/` | El texto debe ser `INC-` seguido de tres cifras. |
| IP | `/^(\d{1,3}\.){3}\d{1,3}$/` | Comprueba cuatro bloques de entre una y tres cifras separados por puntos. |
| Hora | `/^([01]\d|2[0-3]):[0-5]\d$/` | Comprueba una hora válida en formato de 24 horas, de `00:00` a `23:59`. |

La expresión regular de la IP solo comprueba inicialmente la estructura. Por eso el código realiza después otra comprobación para asegurar que cada bloque esté entre 0 y 255.

## 3. MAIN: eventos principales

### Envío del formulario

El evento `submit` ejecuta la validación cuando se envía el formulario.

1. `preventDefault()` evita que el formulario recargue la página.
2. `trim()` elimina espacios al principio y al final de los valores.
3. `test()` comprueba cada valor con su expresión regular.
4. En la IP, `split(".")` separa los bloques y `every()` comprueba que todos estén dentro del rango permitido.
5. Los errores se guardan en un array y `join(" ")` los convierte en un texto.
6. Las clases `err-border` y `ok-border` indican visualmente si cada campo es incorrecto o correcto.

### Delegación de eventos para cerrar tickets

Se añade un único evento `click` a la lista completa, en vez de añadir un evento a cada botón.

- `closest(".btn-cerrar")` localiza el botón de cerrar pulsado.
- `dataset.cod` recupera el código del ticket guardado en el atributo `data-cod`.
- `find()` busca el ticket correspondiente en el array.
- Si el ticket sigue abierto, se marca como resuelto, se actualiza la pantalla y se desactiva el botón.
- Se recalcula el coste pendiente.
- `MemoriaLocal.set()` guarda el array actualizado en LocalStorage.
- `sessionStorage.setItem()` guarda la hora de la última acción durante la sesión del navegador.

## 4. Función `dibujarCola(arrayTickets)`

Esta función recibe un array de tickets y construye su representación HTML.

1. Actualiza el array global `tickets`.
2. Crea un `DocumentFragment` para preparar los elementos antes de insertarlos en el documento.
3. Recorre los tickets con `forEach()`.
4. Crea un elemento `li` para cada ticket y añade una clase según su prioridad.
5. Si el ticket está resuelto, añade la clase `ticket-cerrado`.
6. Crea un `span` con el código, el técnico y la prioridad.
7. Crea un botón para cerrar el ticket y guarda su código en `dataset.cod`.
8. Inserta todos los elementos en la lista mediante `replaceChildren()`.
9. Llama a `actualizarCostePendiente()`.

`textContent` introduce texto como texto, sin interpretarlo como HTML.

## 5. Función `actualizarCostePendiente()`

Calcula el coste total de los tickets que todavía no están resueltos.

- `reduce()` recorre el array y acumula los costes.
- El coste de cada ticket se calcula con `(minutosResolucion / 60) * costeHora`.
- Los tickets resueltos no se suman.
- `toFixed(2)` muestra el resultado con dos decimales.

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
| `localStorage` | Guarda datos que permanecen entre sesiones. |
| `sessionStorage` | Guarda datos durante la sesión de la pestaña. |

## 7. Dependencias de otros ejercicios

Este código utiliza `MemoriaLocal.set()` del ejercicio 3 para guardar los tickets actualizados. También presupone que los tickets se cargan desde otra parte del proyecto y se muestran llamando a `dibujarCola()`.
