Ejercicio 2: Manipulación del DOM, Eventos y RegEx
Archivo: apellido1_apellido2_nombre_ejercicio2.js

Validación lógica de formulario: Selecciona las expresiones regulares correctas del banco y asígnalas
a const PATRONES = { matricula, vin, tarifa } . Matrícula exige 4 dígitos, guion y 3
consonantes mayúsculas; Bastidor exige 17 caracteres alfanuméricos válidos (sin I, O, Q); y Tarifa
exige parte entera numérica, punto decimal y exactamente 2 decimales. Intercepta el submit de

#form-vehiculo con e.preventDefault() , evalúa con .test() , aplica .input-mal o .input-
bien a cada input y escribe o limpia el aviso en su etiqueta <small> .

Renderizado optimizado sin reflows: Crea renderizarFlota(listaVehiculos) para generar
tarjetas <article class="card"> dentro de #contenedor-flota utilizando
createDocumentFragment() o createElement() para realizar una única inserción en el DOM
(prohibido concatenar innerHTML += en bucle). Asigna la clase bateria-baja si bateria < 20 o
bateria-ok en caso contrario, añade inactivo si disponible es false , e incluye el botón:
<button class="btn-toggle" data-mat="${v.matricula}">Cambiar Estado</button> .
Delegación de eventos y conteo con .reduce(): Registra un único evento click en el contenedor
padre #contenedor-flota usando e.target.closest('.btn-toggle') para alternar la propiedad
booleana disponible del vehículo en el array, mutar su clase visual inactivo y actualizar el
contador #contador-operativos calculando con .reduce() cuántos vehículos tienen disponible
=== true .

# Ejercicio 2 - DOM, eventos y Regex

## 1. Objetivo

Este ejercicio permite gestionar una flota de vehículos desde la página web. Utiliza expresiones regulares para validar los datos de un vehículo, eventos del DOM para modificar su disponibilidad y funciones para representar la flota y contar los vehículos operativos.

## 2. Patrones regulares

Los patrones se guardan en el objeto `PATRONES`.

| Campo | Expresión regular | Qué valida |
|---|---|---|
| Matrícula | `/^\\d{4}-[B-DF-HJ-NP-TV-Z]{3}$/` | Cuatro números, un guion y tres letras permitidas. |
| VIN | `/^[A-HJ-NPR-Z0-9]{17}$/` | Exactamente 17 caracteres alfanuméricos, excluyendo ciertas letras. |
| Tarifa | `/^\\d+\\.\\d{2}$/` | Uno o más números, un punto y exactamente dos decimales. |

Los símbolos principales son:

- `^`: inicio del texto.
- `$`: final del texto.
- `\\d`: cualquier dígito del 0 al 9.
- `{n}`: exige exactamente `n` caracteres o repeticiones.
- `+`: exige una o más repeticiones.
- `[ ]`: define un conjunto de caracteres permitidos.
- `.`: en una expresión regular significa cualquier carácter; `\\.` representa un punto literal.

El método `.test()` comprueba si un texto cumple el patrón y devuelve `true` o `false`.

## 3. Elementos del DOM

Se seleccionan el formulario `form-vehiculo` y el contenedor `contenedor-flota` mediante `document.getElementById()`.

También se seleccionan los campos y mensajes de validación dentro del evento de envío.

## 4. Delegación de eventos para cambiar la disponibilidad

El contenedor de la flota escucha los clics de sus elementos. En lugar de añadir un evento a cada botón, se utiliza la delegación de eventos.

- `e.target` identifica el elemento que recibió el clic.
- `.closest(".btn-toggle")` busca el botón correspondiente o un antecesor con esa clase.
- `.contains()` comprueba que el botón pertenece al contenedor.
- `dataset.mat` recupera la matrícula guardada en el atributo `data-mat`.
- `.find()` localiza el vehículo correspondiente en el array.

Cuando se encuentra el vehículo, se invierte su disponibilidad con `!vehiculo.disponible`. Después se actualiza la clase visual, el texto del estado y el contador.

Los cambios se guardan mediante `AlmacenFlota.guardar()`. También se incrementa en `sessionStorage` el número de cambios realizados durante la sesión.

## 5. Validación y registro de vehículos

Al enviar el formulario se ejecuta `preventDefault()` para evitar que la página se recargue.

Se comprueban los tres campos con `.test()` y se actualizan sus clases CSS y mensajes:

- `input-bien`: el dato es válido.
- `input-mal`: el dato no es válido.

Si todos los campos son correctos, se crea un objeto con los datos del nuevo vehículo. `parseFloat()` convierte la tarifa de texto a número decimal.

Antes de añadirlo, `.some()` comprueba si ya existe un vehículo con la misma matrícula. Si no existe, se añade al array con `.push()`, se vuelve a dibujar la flota y se guardan los cambios.

## 6. Función `renderizarFlota()`

Esta función recorre los vehículos con un bucle `for` y crea los elementos HTML necesarios para cada tarjeta.

- `document.createElement()` crea los elementos.
- `.classList.add()` añade clases CSS según la batería y la disponibilidad.
- `.textContent` introduce texto en los elementos.
- `.dataset.mat` guarda la matrícula en el botón.
- `document.createDocumentFragment()` permite preparar los elementos antes de insertarlos en el DOM.
- `.append()` añade los elementos a la tarjeta.
- `.replaceChildren()` sustituye el contenido anterior del contenedor por el nuevo fragmento.

Al final llama a `actualizarContador()`.

## 7. Función `actualizarContador()`

Utiliza `reduce()` para contar los vehículos que tienen `disponible === true`.

- `total` acumula el número de vehículos operativos.
- `vehiculo` representa el elemento actual del array.
- El valor inicial del acumulador es `0`.

El resultado se muestra en el elemento HTML con el ID `contador-operativos`.

## 8. Almacenamiento web

- `localStorage` conserva los datos aunque se cierre el navegador.
- `sessionStorage` conserva los datos durante la sesión de la pestaña.
- `AlmacenFlota.guardar()` es una función externa de este proyecto que guarda el array de vehículos.

## 9. Conceptos que debes recordar

| Método o propiedad | Función |
|---|---|
| `.test()` | Comprueba si un texto cumple una expresión regular. |
| `.closest()` | Busca el antecesor más cercano que coincide con un selector. |
| `.contains()` | Comprueba si un elemento está dentro de otro. |
| `.find()` | Devuelve el primer elemento que cumple una condición. |
| `.some()` | Comprueba si al menos un elemento cumple una condición. |
| `.push()` | Añade un elemento al array. |
| `.reduce()` | Acumula un resultado recorriendo un array. |
| `.classList.toggle()` | Añade o quita una clase CSS. |
| `.replaceChildren()` | Sustituye los hijos de un elemento. |
| `preventDefault()` | Evita el comportamiento predeterminado del evento. |

## 10. Requisitos del proyecto

- Debe existir el formulario con ID `form-vehiculo`.
- Debe existir el contenedor con ID `contenedor-flota`.
- Deben existir los campos y mensajes con los IDs utilizados en el JavaScript.
- Debe existir el elemento `contador-operativos`.
- Debe estar disponible el array global `listaVehiculos`.
- Debe estar definido `AlmacenFlota.guardar()`.
- Los botones generados deben conservar la clase `btn-toggle` y el atributo `data-mat`.
