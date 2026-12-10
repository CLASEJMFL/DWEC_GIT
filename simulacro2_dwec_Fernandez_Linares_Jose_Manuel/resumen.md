# DWEC -- Chuleta de funciones por ejercicio

## Helpdesk IT

Resumen centrado en **las funciones, métodos y estructuras que se
utilizan en cada ejercicio**. No incluye explicaciones largas.

------------------------------------------------------------------------

# Ejercicio 1 -- Métricas y arrays

## `analizarRendimiento(arrayTickets)`

**Se utiliza:** `for`, `length`, `if`, `return`.

Sirve para calcular los minutos totales, el ticket de mayor coste y el
número de tickets sin resolver.

``` javascript
function analizarRendimiento(arrayTickets) {
    let totalMinutos = 0;
    let ticketsSinResolver = 0;
    let ticketMasCaro = null;
    let costeMaximo = 0;

    // En este ejercicio se exige for clásico
    for (let i = 0; i < arrayTickets.length; i++) {
        let ticket = arrayTickets[i];

        totalMinutos += ticket.minutosResolucion;

        if (ticket.resuelto === false) {
            ticketsSinResolver++;
        }

        let coste = (ticket.minutosResolucion / 60) * ticket.costeHora;

        if (ticketMasCaro === null || coste > costeMaximo) {
            costeMaximo = coste;
            ticketMasCaro = ticket;
        }
    }

    return {
        totalMinutos,
        ticketMasCaro,
        ticketsSinResolver
    };
}
```

## `formatearTecnicosActivos(arrayTickets)`

**Se utiliza:** `filter()`, `map()`, `trim()`, `toUpperCase()`,
`toFixed()`.

Filtra tickets abiertos y transforma sus datos al formato solicitado.

``` javascript
function formatearTecnicosActivos(arrayTickets) {
    return arrayTickets
        .filter(ticket => ticket.resuelto === false)
        .map(ticket => {
            let nombre = ticket.tecnico.trim().toUpperCase();
            let horas = (ticket.minutosResolucion / 60).toFixed(2);

            return `[${ticket.prioridad.toUpperCase()}] ${nombre} - ${horas}h`;
        });
}
```

## Evento del botón

**Se utiliza:** `getElementById()`, `addEventListener()`,
`console.table()`.

``` javascript
document.getElementById("btn-metricas")
    .addEventListener("click", function() {
        let resultado = analizarRendimiento(tickets);
        console.table(resultado);

        let tecnicos = formatearTecnicosActivos(tickets);
        console.table(tecnicos);
    });
```

------------------------------------------------------------------------

# Ejercicio 2 -- Formularios, DOM y eventos

## Objeto `VALIDACIONES`

**Se utiliza:** expresiones regulares (`RegExp`) y `.test()`.

``` javascript
const VALIDACIONES = {
    codigo: /^INC-\d{3}$/,
    ip: /^(\d{1,3}\.){3}\d{1,3}$/,
    hora: /^([01]\d|2[0-3]):[0-5]\d$/
};

// Ejemplo de comprobación
VALIDACIONES.codigo.test("INC-908");
```

Para la IP, además del formato, el ejercicio comprueba que cada bloque
esté entre 0 y 255.

## Validar el formulario

**Se utiliza:** `addEventListener("submit")`, `preventDefault()`,
`classList.add()`, `classList.remove()`, `textContent`.

``` javascript
formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    // Comprobar los valores con VALIDACIONES
    // Añadir ok-border si son correctos
    // Añadir err-border si son incorrectos
    // Mostrar el resultado en errores-form
});
```

## `dibujarCola(arrayTickets)`

**Se utiliza:** `forEach()`, `createElement()`,
`createDocumentFragment()`, `appendChild()`, `replaceChildren()`,
`classList.add()`.

Crea los elementos `li` y los botones para representar los tickets.

``` javascript
function dibujarCola(arrayTickets) {
    const fragmento = document.createDocumentFragment();

    arrayTickets.forEach(ticket => {
        const li = document.createElement("li");
        const boton = document.createElement("button");

        li.textContent = `${ticket.codigo} - ${ticket.tecnico}`;

        boton.textContent = "Cerrar";
        boton.classList.add("btn-cerrar");
        boton.dataset.cod = ticket.codigo;

        li.appendChild(boton);
        fragmento.appendChild(li);
    });

    lista.replaceChildren(fragmento);
}
```

En el ejercicio completo también se añaden las clases de prioridad y
`ticket-cerrado` cuando corresponda.

## Delegación de eventos para cerrar tickets

**Se utiliza:** `addEventListener("click")`, `e.target`, `closest()`,
`dataset`, `find()`, `classList.add()`, `disabled`.

``` javascript
lista.addEventListener("click", function(e) {
    const boton = e.target.closest(".btn-cerrar");

    if (!boton) return;

    const codigo = boton.dataset.cod;
    const ticket = tickets.find(t => t.codigo === codigo);

    if (ticket) {
        ticket.resuelto = true;
        boton.closest("li").classList.add("ticket-cerrado");
        boton.disabled = true;
    }
});
```

## Calcular el coste pendiente

**Se utiliza:** `reduce()` y `toFixed()`.

``` javascript
const costePendiente = tickets.reduce((total, ticket) => {
    if (ticket.resuelto === false) {
        return total + (ticket.minutosResolucion / 60) * ticket.costeHora;
    }

    return total;
}, 0);

costeElemento.textContent = costePendiente.toFixed(2) + " €";
```

------------------------------------------------------------------------

# Ejercicio 3 -- Almacenamiento web

## Objeto `MemoriaLocal`

**Se utiliza:** `localStorage.setItem()`, `localStorage.getItem()`,
`JSON.stringify()`, `JSON.parse()`, `try/catch`.

``` javascript
const MemoriaLocal = {
    set: function(clave, valor) {
        localStorage.setItem(clave, JSON.stringify(valor));
    },

    get: function(clave) {
        try {
            return JSON.parse(localStorage.getItem(clave));
        } catch (error) {
            return null;
        }
    }
};
```

## Guardar los tickets

``` javascript
MemoriaLocal.set("helpdesk_cola", tickets);
```

Se llama al cargar los tickets y al cerrar uno.

## Recuperar los tickets al cargar la página

**Se utiliza:** `DOMContentLoaded`, `MemoriaLocal.get()`,
`Array.isArray()`.

``` javascript
document.addEventListener("DOMContentLoaded", function() {
    const guardados = MemoriaLocal.get("helpdesk_cola");

    if (Array.isArray(guardados)) {
        tickets = guardados;
        dibujarCola(tickets);
    }
});
```

## Guardar la última acción de la sesión

**Se utiliza:** `sessionStorage.setItem()`, `Date()`,
`toLocaleTimeString()`.

``` javascript
sessionStorage.setItem(
    "ultimaAccion",
    new Date().toLocaleTimeString()
);
```

------------------------------------------------------------------------

# Ejercicio 4 -- Fetch y programación asíncrona

## Función de carga con `async/await`

**Se utiliza:** `async`, `await`, `fetch()`, `respuesta.ok`,
`respuesta.status`, `respuesta.json()`, `throw`, `try/catch/finally`.

``` javascript
async function cargarTickets() {
    try {
        const respuesta = await fetch("tickets.json");

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const datosTickets = await respuesta.json();

        tickets = datosTickets;
        dibujarCola(tickets);
        MemoriaLocal.set("helpdesk_cola", tickets);

    } catch (error) {
        console.error(error);

    } finally {
        // Se ejecuta siempre
    }
}
```

## Cancelar la petición

**Se utiliza:** `AbortController`, `signal`, `abort()` y la propiedad
`error.name`.

``` javascript
let controlador = new AbortController();

const respuesta = await fetch("tickets.json", {
    signal: controlador.signal
});

// Para cancelar desde el botón:
controlador.abort();
```

Para distinguir la cancelación en el `catch`:

``` javascript
if (error.name === "AbortError") {
    logRed.textContent = "Petición cancelada.";
}
```

## Promesas de los servidores

**Se utiliza:** `Promise.reject()`, `Promise()`, `setTimeout()`,
`resolve()`, `Promise.any()`, `.then()`, `.catch()`, `AggregateError`.

``` javascript
const europa = Promise.reject(
    new Error("Nodo Europa caído")
);

const america = new Promise(resolve => {
    setTimeout(() => {
        resolve("Conectado a Nodo América (900ms)");
    }, 900);
});

const asia = new Promise(resolve => {
    setTimeout(() => {
        resolve("Conectado a Nodo Asia (400ms)");
    }, 400);
});

Promise.any([europa, america, asia])
    .then(resultado => {
        console.log(resultado);
    })
    .catch(error => {
        if (error instanceof AggregateError) {
            console.log("Todos los servidores han fallado");
        }
    });
```

`Promise.any()` devuelve la primera promesa que se cumple correctamente.
Si todas fallan, produce un `AggregateError`.

------------------------------------------------------------------------

# Tabla rápida de métodos

  -----------------------------------------------------------------------
  Método / función                    Uso
  ----------------------------------- -----------------------------------
  `for`                               Recorrer un array con índice

  `filter()`                          Filtrar elementos

  `map()`                             Transformar elementos

  `find()`                            Encontrar el primer elemento que
                                      cumple

  `reduce()`                          Acumular un resultado

  `forEach()`                         Ejecutar una función por cada
                                      elemento

  `trim()`                            Quitar espacios exteriores

  `toUpperCase()`                     Convertir a mayúsculas

  `toFixed(2)`                        Mostrar dos decimales

  `console.table()`                   Mostrar datos en tabla

  `.test()`                           Comprobar una expresión regular

  `preventDefault()`                  Evitar el envío predeterminado del
                                      formulario

  `classList.add()` / `remove()`      Añadir o quitar clases CSS

  `createElement()`                   Crear elementos HTML

  `createDocumentFragment()`          Crear un fragmento temporal

  `appendChild()`                     Añadir un nodo

  `replaceChildren()`                 Sustituir los hijos de un elemento

  `closest()`                         Buscar el antecesor más cercano que
                                      coincide

  `dataset`                           Leer atributos `data-*`

  `JSON.stringify()`                  Convertir datos a texto JSON

  `JSON.parse()`                      Convertir texto JSON a datos

  `localStorage.setItem()` /          Guardar y recuperar datos
  `getItem()`                         persistentes

  `sessionStorage.setItem()`          Guardar datos de sesión

  `DOMContentLoaded`                  Esperar a que el DOM esté
                                      construido

  `fetch()`                           Realizar una petición HTTP

  `async` / `await`                   Trabajar con promesas de forma
                                      secuencial

  `try` / `catch` / `finally`         Gestionar errores y ejecutar código
                                      final

  `AbortController`                   Cancelar una petición

  `Promise.any()`                     Obtener la primera promesa cumplida

  `AggregateError`                    Error si todas las promesas de
                                      `Promise.any()` fallan
  -----------------------------------------------------------------------

## Lo imprescindible para memorizar

1.  **Ejercicio 1:** `for`, `filter`, `map`, `trim`, `toUpperCase`,
    `toFixed`, `console.table`.
2.  **Ejercicio 2:** regex y `.test()`, `preventDefault`, manipulación
    del DOM, delegación con `closest`, `dataset`, `find` y `reduce`.
3.  **Ejercicio 3:** `localStorage`, `sessionStorage`, `JSON.stringify`,
    `JSON.parse`, `try/catch` y `DOMContentLoaded`.
4.  **Ejercicio 4:** `fetch`, `async/await`, `respuesta.ok`,
    `try/catch/finally`, `AbortController` y `Promise.any`.
