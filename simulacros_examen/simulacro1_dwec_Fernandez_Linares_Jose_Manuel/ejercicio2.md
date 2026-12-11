# Ejercicio 2: Manipulación del DOM, Eventos y RegEx

**Archivo:** `apellido1_apellido2_nombre_ejercicio2.js`

## 1. Validación lógica de formulario

Selecciona las expresiones regulares correctas del banco y asígnalas a `const PATRONES = { matricula, vin, tarifa }`.

Los patrones deben validar los siguientes campos:

- **Matrícula:** exige 4 dígitos, un guion y 3 consonantes mayúsculas. Se utiliza `/^\d{4}-[B-DF-HJ-NP-TV-Z]{3}$/`.
- **Bastidor (VIN):** exige exactamente 17 caracteres alfanuméricos válidos, excluyendo las letras I, O y Q. Se utiliza `/^[A-HJ-NPR-Z0-9]{17}$/`.
- **Tarifa:** exige una parte entera numérica, un punto decimal y exactamente 2 decimales. Se utiliza `/^\d+\.\d{2}$/`.

Los símbolos principales de las expresiones regulares son:

| Símbolo | Función |
|---|---|
| `^` | Inicio del texto. |
| `$` | Final del texto. |
| `\d` | Cualquier dígito del 0 al 9. |
| `{n}` | Exige exactamente n caracteres o repeticiones. |
| `+` | Exige una o más repeticiones. |
| `[ ]` | Define un conjunto de caracteres permitidos. |
| `\.` | Representa un punto literal. |

Intercepta el evento `submit` de `#form-vehiculo` utilizando `e.preventDefault()` para evitar que la página se recargue.

Evalúa cada campo mediante `.test()` y aplica las siguientes clases CSS:

- `input-mal`: cuando el dato no es válido.
- `input-bien`: cuando el dato es válido.

Escribe un aviso en la etiqueta `<small>` correspondiente cuando exista un error y limpia el aviso cuando el campo sea correcto.

## 2. Selección de elementos del DOM

Selecciona el formulario `form-vehiculo` y el contenedor `contenedor-flota` mediante `document.getElementById()`.

También se deben seleccionar los campos del formulario y sus mensajes de validación para poder modificar sus clases CSS y mostrar los errores correspondientes.

## 3. Renderizado optimizado sin reflows

Crea la función `renderizarFlota(listaVehiculos)` para generar tarjetas `<article class="card">` dentro de `#contenedor-flota`.

Utiliza `document.createElement()` y `document.createDocumentFragment()` para crear los elementos antes de insertarlos en el DOM.

No se permite concatenar `innerHTML +=` dentro de un bucle.

Cada tarjeta debe mostrar la información del vehículo y cumplir las siguientes condiciones:

- Asignar la clase `bateria-baja` si `bateria < 20`.
- Asignar la clase `bateria-ok` en caso contrario.
- Añadir la clase `inactivo` si `disponible === false`.
- Incluir un botón con la clase `btn-toggle` y el atributo `data-mat` con la matrícula del vehículo.

Ejemplo del botón:

`<button class="btn-toggle" data-mat="${v.matricula}">Cambiar Estado</button>`

Los métodos y propiedades utilizados son:

| Método o propiedad | Función |
|---|---|
| `document.createElement()` | Crea elementos HTML. |
| `document.createDocumentFragment()` | Prepara varios elementos antes de insertarlos en el DOM. |
| `.classList.add()` | Añade clases CSS. |
| `.textContent` | Introduce texto en un elemento. |
| `.dataset.mat` | Guarda la matrícula en el atributo `data-mat`. |
| `.append()` | Añade elementos a otro elemento. |
| `.replaceChildren()` | Sustituye el contenido anterior por los nuevos elementos. |

Al finalizar el renderizado se debe llamar a `actualizarContador()`.

## 4. Delegación de eventos y conteo con reduce()

Registra un único evento `click` en el contenedor padre `#contenedor-flota`, utilizando delegación de eventos.

Dentro del evento utiliza `e.target.closest('.btn-toggle')` para identificar si se ha pulsado un botón de cambio de estado.

Los pasos que debe realizar son:

1. Comprobar que el elemento pulsado corresponde a un botón `.btn-toggle`.
2. Recuperar la matrícula mediante `dataset.mat`.
3. Localizar el vehículo correspondiente en el array utilizando `.find()`.
4. Invertir su disponibilidad mediante `!vehiculo.disponible`.
5. Actualizar la clase visual `inactivo` de la tarjeta utilizando `classList.toggle()`.
6. Actualizar el contador de vehículos operativos mediante `actualizarContador()`.

El contador debe calcularse utilizando `.reduce()`, contando únicamente los vehículos cuya propiedad `disponible === true`.

También se debe guardar el array actualizado mediante `AlmacenFlota.guardar()`.

Para registrar el número de cambios realizados durante la sesión se utiliza `sessionStorage`.

## 5. Validación y registro de vehículos

Cuando se envía el formulario se ejecuta `preventDefault()` para evitar el comportamiento predeterminado del evento.

Se comprueban los tres campos mediante `.test()` y se actualizan sus clases CSS y mensajes de error.

Si todos los campos son correctos:

1. Se crea un objeto con los datos del nuevo vehículo.
2. Se utiliza `parseFloat()` para convertir la tarifa de texto a un número decimal.
3. Se comprueba mediante `.some()` si ya existe un vehículo con la misma matrícula.
4. Si no existe, se añade al array mediante `.push()`.
5. Se vuelve a dibujar la flota mediante `renderizarFlota()`.
6. Se guardan los cambios mediante `AlmacenFlota.guardar()`.

## 6. Función actualizarContador()

Implementa `actualizarContador()` utilizando `.reduce()` para contar los vehículos que tienen `disponible === true`.

- `total`: acumula el número de vehículos operativos.
- `vehiculo`: representa el vehículo actual del array.
- El valor inicial del acumulador es `0`.

El resultado se muestra en el elemento HTML con el ID `contador-operativos`.

## 7. Almacenamiento web

Se utilizan los siguientes mecanismos de almacenamiento:

- **localStorage:** conserva los datos aunque se cierre el navegador.
- **sessionStorage:** conserva los datos durante la sesión de la pestaña.
- **AlmacenFlota.guardar():** función externa del proyecto que guarda el array de vehículos.

## 8. Conceptos que se trabajan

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
| `parseFloat()` | Convierte un texto en un número decimal. |
| `localStorage` | Guarda información de forma persistente. |
| `sessionStorage` | Guarda información durante la sesión. |

## 9. Requisitos del proyecto

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio2.js`.
- Debe existir el formulario con ID `form-vehiculo`.
- Debe existir el contenedor con ID `contenedor-flota`.
- Deben existir los campos y mensajes de validación con los IDs utilizados en el JavaScript.
- Debe existir el elemento `contador-operativos`.
- Debe estar disponible el array global `listaVehiculos`.
- Debe estar definida la función externa `AlmacenFlota.guardar()`.
- Los botones generados deben conservar la clase `btn-toggle` y el atributo `data-mat`.
- La delegación de eventos debe realizarse desde el contenedor padre.
- El renderizado debe utilizar `createDocumentFragment()` o `createElement()` para evitar inserciones repetidas dentro del bucle.
- El contador debe calcularse mediante `.reduce()`.