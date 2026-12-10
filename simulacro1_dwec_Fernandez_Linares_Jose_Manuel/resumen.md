# Resumen de funciones utilizadas -- Simulacro DWEC 1

Chuleta de estudio organizada por ejercicios, con las funciones, métodos
y conceptos principales.

## 1. Ejercicio 1 -- Algoritmia y Arrays

  ------------------------------------------------------------------------------
  Función / método                           Para qué sirve
  ------------------------------------------ -----------------------------------
  `auditarBaterias(listaVehiculos)`          Analiza las baterías y kilómetros
                                             de la flota.

  `generarEtiquetasTarifa(listaVehiculos)`   Genera las tarifas por hora de
                                             vehículos disponibles.

  `for`                                      Recorre un array mediante un bucle
                                             tradicional.

  `.filter()`                                Filtra elementos que cumplen una
                                             condición.

  `.map()`                                   Transforma los elementos de un
                                             array.

  `.toUpperCase()`                           Convierte un texto a mayúsculas.

  `.toFixed(2)`                              Deja un número con dos decimales.

  `.addEventListener()`                      Detecta eventos, como un clic.

  `console.log()`                            Muestra información en consola.

  `console.table()`                          Muestra datos en forma de tabla.
  ------------------------------------------------------------------------------

### Ejemplo

``` javascript
let disponibles = listaVehiculos
    .filter(v => v.disponible === true)
    .map(v => v.modelo.toUpperCase());
```

**Claves:** `for` recorre; `filter()` selecciona; `map()` transforma;
`toFixed(2)` muestra dos decimales.

## 2. Ejercicio 2 -- DOM, Eventos y RegEx

  -----------------------------------------------------------------------
  Función / método                    Para qué sirve
  ----------------------------------- -----------------------------------
  `getElementById()`                  Selecciona un elemento HTML por su
                                      ID.

  `.addEventListener()`               Escucha eventos.

  `e.preventDefault()`                Evita el comportamiento
                                      predeterminado del formulario.

  `.test()`                           Comprueba si un texto cumple una
                                      expresión regular.

  `.classList.add()`                  Añade una clase CSS.

  `.classList.remove()`               Elimina una clase CSS.

  `.classList.toggle()`               Activa o desactiva una clase CSS.

  `.textContent`                      Cambia o consulta el texto de un
                                      elemento.

  `createElement()`                   Crea un elemento HTML.

  `createDocumentFragment()`          Agrupa elementos para insertarlos
                                      de una vez.

  `.appendChild()`                    Añade un elemento dentro de otro.

  `.replaceChildren()`                Sustituye los hijos de un elemento.

  `.closest()`                        Busca el antecesor más cercano que
                                      coincide con un selector.

  `.find()`                           Busca un elemento dentro de un
                                      array.

  `.reduce()`                         Reduce un array a un único
                                      resultado acumulado.

  `.some()`                           Comprueba si algún elemento cumple
                                      una condición.

  `.dataset`                          Accede a los atributos `data-*` de
                                      HTML.

  `.reset()`                          Limpia los campos de un formulario.
  -----------------------------------------------------------------------

### Expresiones regulares del ejercicio

``` javascript
const PATRONES = {
    matricula: /^\d{4}-[B-DF-HJ-NP-TV-Z]{3}$/,
    vin: /^[A-HJ-NPR-Z0-9]{17}$/,
    tarifa: /^\d+\.\d{2}$/
};
```

-   `.test()` valida los datos.
-   `classList.add()` marca el campo como correcto o incorrecto.
-   `preventDefault()` evita el envío normal del formulario.

### Crear elementos del DOM

``` javascript
let tarjeta = document.createElement("article");
tarjeta.classList.add("card");
contenedor.appendChild(tarjeta);
```

### Contar elementos con `reduce()`

``` javascript
let total = listaVehiculos.reduce((contador, v) => {
    return v.disponible ? contador + 1 : contador;
}, 0);
```

Este ejemplo cuenta los vehículos disponibles.

## 3. Ejercicio 3 -- Almacenamiento Web

  -----------------------------------------------------------------------
  Función / método                    Para qué sirve
  ----------------------------------- -----------------------------------
  `JSON.stringify()`                  Convierte un objeto o array en
                                      texto JSON.

  `JSON.parse()`                      Convierte un texto JSON en objeto o
                                      array.

  `localStorage.setItem()`            Guarda datos en el almacenamiento
                                      local del navegador.

  `localStorage.getItem()`            Recupera datos del almacenamiento
                                      local.

  `sessionStorage.setItem()`          Guarda datos durante la sesión de
                                      la pestaña.

  `sessionStorage.getItem()`          Recupera datos de la sesión.

  `try...catch`                       Captura errores sin detener la
                                      ejecución.

  `DOMContentLoaded`                  Detecta cuándo se ha cargado y
                                      analizado el HTML.

  `Array.isArray()`                   Comprueba si una variable es un
                                      array.
  -----------------------------------------------------------------------

### Guardar información

``` javascript
localStorage.setItem(
    "dwec_flota_ev",
    JSON.stringify(listaVehiculos)
);
```

### Recuperar información

``` javascript
let datos = JSON.parse(
    localStorage.getItem("dwec_flota_ev")
);
```

### Diferencia entre los almacenamientos

  -----------------------------------------------------------------------
  `localStorage`                      `sessionStorage`
  ----------------------------------- -----------------------------------
  Los datos persisten al cerrar y     Los datos se mantienen durante la
  volver a abrir el navegador, hasta  sesión de la pestaña.
  que se eliminen.                    

  En el simulacro guarda la flota.    En el simulacro guarda el contador
                                      de cambios de sesión.
  -----------------------------------------------------------------------

## 4. Ejercicio 4 -- Asincronía, Fetch y Concurrencia

  -----------------------------------------------------------------------
  Función / método                    Para qué sirve
  ----------------------------------- -----------------------------------
  `async`                             Declara una función asíncrona.

  `await`                             Espera el resultado de una promesa
                                      dentro de una función asíncrona.

  `fetch()`                           Realiza peticiones HTTP.

  `.json()`                           Convierte el cuerpo de una
                                      respuesta en datos JSON.

  `.ok`                               Indica si la respuesta HTTP tiene
                                      un estado satisfactorio.

  `AbortController()`                 Permite controlar la cancelación de
                                      peticiones.

  `.abort()`                          Cancela una petición asociada a su
                                      señal.

  `Promise.allSettled()`              Espera a que todas las promesas
                                      terminen, tanto si se resuelven
                                      como si se rechazan.

  `Promise()`                         Crea una promesa.

  `resolve()`                         Resuelve una promesa correctamente.

  `reject()`                          Rechaza una promesa.

  `setTimeout()`                      Ejecuta una función después de un
                                      tiempo.

  `.forEach()`                        Recorre los elementos de un array.

  `.status`                           En el resultado de `allSettled`,
                                      indica `fulfilled` o `rejected`.
  -----------------------------------------------------------------------

### Ejemplo de Fetch

``` javascript
async function descargar() {
    try {
        let respuesta = await fetch("flota.json");

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        let datos = await respuesta.json();
        console.log(datos);

    } catch (error) {
        console.error(error);
    }
}
```

### Ejemplo de AbortController

``` javascript
let controlador = new AbortController();

fetch("flota.json", {
    signal: controlador.signal
});

// Cancelar la petición
controlador.abort();
```

### Ejemplo de Promise.allSettled()

``` javascript
let resultados = await Promise.allSettled([
    fetch("flota.json"),
    new Promise(resolve => setTimeout(resolve, 600)),
    new Promise((resolve, reject) =>
        setTimeout(() => reject(new Error("Fallo")), 300)
    )
]);
```

Para comprobar los resultados:

``` javascript
resultados.forEach(resultado => {
    if (resultado.status === "fulfilled") {
        console.log("Correcto");
    } else {
        console.log("Error");
    }
});
```

## 5. Chuleta rápida: métodos y conceptos clave

### Arrays

-   `for`
-   `filter()`
-   `map()`
-   `reduce()`
-   `find()`
-   `some()`
-   `forEach()`

### DOM y eventos

-   `getElementById()`
-   `addEventListener()`
-   `preventDefault()`
-   `createElement()`
-   `classList.add()`
-   `classList.toggle()`
-   `closest()`

### Almacenamiento

-   `JSON.stringify()`
-   `JSON.parse()`
-   `setItem()`
-   `getItem()`
-   `try...catch`

### Asincronía

-   `async`
-   `await`
-   `fetch()`
-   `AbortController()`
-   `Promise.allSettled()`
-   `setTimeout()`

## 6. Diferencias que pueden preguntarse en el examen

  -----------------------------------------------------------------------
  Conceptos                           Diferencia
  ----------------------------------- -----------------------------------
  `map()` y `filter()`                `map()` transforma; `filter()`
                                      selecciona.

  `for` y `forEach()`                 `for` es un bucle tradicional;
                                      `forEach()` es un método de arrays.

  `find()` y `filter()`               `find()` devuelve el primer
                                      elemento que cumple la condición;
                                      `filter()` devuelve un array con
                                      todos los que la cumplen.

  `reduce()` y `map()`                `reduce()` acumula un resultado;
                                      `map()` devuelve un array
                                      transformado.

  `JSON.stringify()` y `JSON.parse()` `stringify()` convierte a texto
                                      JSON; `parse()` convierte desde
                                      texto JSON.

  `localStorage` y `sessionStorage`   `localStorage` persiste hasta que
                                      se elimina; `sessionStorage` dura
                                      durante la sesión de la pestaña.

  `async` y `await`                   `async` declara una función
                                      asíncrona; `await` espera una
                                      promesa.

  `Promise.all()` y                   `Promise.all()` rechaza si una
  `Promise.allSettled()`              promesa falla;
                                      `Promise.allSettled()` espera a
                                      todas y recoge éxitos y errores.
  -----------------------------------------------------------------------

## 7. Consejo para el examen

No memorices solamente los nombres. Aprende qué problema resuelve cada
método y practica escribir un ejemplo pequeño de cada uno. Así podrás
resolver ejercicios aunque cambien los datos o los nombres de las
variables.
