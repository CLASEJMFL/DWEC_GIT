# Guía general de JavaScript para DWEC

## Funciones, arrays, DOM, formularios, almacenamiento y asincronía

Esta guía reúne los conceptos que aparecen en los dos simulacros. Está
organizada por **qué te pueden pedir que hagas** y **cómo se construye
la solución**, no por las actividades concretas de los exámenes. Los
nombres de variables y los datos de los ejemplos son inventados y
genéricos.

------------------------------------------------------------------------

# 1. Estructura básica de JavaScript

## Variables

``` js
let edad = 20;          // Puede cambiar
const nombre = "Ana";   // No se reasigna
var antiguo = true;     // Forma antigua; normalmente evita usarla
```

-   `const`: úsala por defecto si no vas a reasignar la variable.
-   `let`: úsala cuando el valor vaya a cambiar.
-   Los objetos y arrays declarados con `const` pueden modificarse por
    dentro; lo que no se puede hacer es reasignar la variable.

## Tipos de datos

``` js
let texto = "Hola";       // string
let numero = 25;          // number
let activo = true;        // boolean
let vacio = null;         // ausencia intencionada de valor
let sinValor;             // undefined
let lista = [1, 2, 3];    // array
let persona = { nombre: "Ana", edad: 20 }; // objeto
```

## Condicionales

``` js
if (edad >= 18) {
    console.log("Mayor de edad");
} else if (edad >= 16) {
    console.log("Tiene al menos 16 años");
} else {
    console.log("Menor de 16");
}
```

Operadores habituales:

  Operador      Significado
  ------------- --------------------------------------
  `===`         Igualdad estricta (valor y tipo)
  `!==`         Desigualdad estricta
  `>` / `<`     Mayor / menor
  `>=` / `<=`   Mayor o igual / menor o igual
  `&&`          Y: deben cumplirse ambas condiciones
  `||`          O: basta con que se cumpla una
  `!`           Niega una condición

**Consejo:** normalmente usa `===` en vez de `==` para evitar
conversiones automáticas de tipo.

## Bucles

### `for` clásico

Útil cuando necesitas controlar el índice o te exigen un bucle
tradicional.

``` js
for (let i = 0; i < lista.length; i++) {
    console.log(lista[i]);
}
```

-   `let i = 0`: inicialización.
-   `i < lista.length`: condición para continuar.
-   `i++`: aumenta el índice en cada vuelta.
-   `lista[i]`: elemento actual.

### `while`

Repite mientras la condición sea verdadera.

``` js
let i = 0;

while (i < lista.length) {
    console.log(lista[i]);
    i++;
}
```

No olvides modificar la variable de control para evitar un bucle
infinito.

------------------------------------------------------------------------

# 2. Funciones

Una función agrupa instrucciones para poder reutilizarlas.

## Declarar y llamar a una función

``` js
function saludar(nombre) {
    return "Hola, " + nombre;
}

let mensaje = saludar("Lucía");
console.log(mensaje);
```

-   `function`: declara la función.
-   `saludar`: nombre.
-   `nombre`: parámetro, es el dato que recibe.
-   `return`: devuelve un resultado y termina la función.
-   `saludar("Lucía")`: llamada con un argumento.

## Función con varios parámetros

``` js
function calcularPrecio(precio, cantidad) {
    let total = precio * cantidad;
    return total;
}

let resultado = calcularPrecio(12, 3);
```

El orden de los argumentos debe coincidir con el de los parámetros.

## Función que procesa un array

Patrón general:

``` js
function analizarDatos(datos) {
    let contador = 0;
    let suma = 0;

    for (let i = 0; i < datos.length; i++) {
        let elemento = datos[i];

        suma += elemento.valor;

        if (elemento.activo === true) {
            contador++;
        }
    }

    let media = datos.length > 0 ? suma / datos.length : 0;

    return {
        total: suma,
        cantidadActivos: contador,
        media: media
    };
}
```

**Cómo plantearla en un examen:**

1.  Identifica qué recibe: normalmente un array.
2.  Crea variables acumuladoras antes del bucle.
3.  Recorre el array.
4.  Actualiza sumas, contadores o máximos dentro del bucle.
5.  Devuelve los resultados con `return`.
6.  Si piden varios resultados, suele ser cómodo devolver un objeto.

## Encontrar el máximo con un bucle

``` js
function buscarMayor(datos) {
    if (datos.length === 0) {
        return null;
    }

    let mayor = datos[0];

    for (let i = 1; i < datos.length; i++) {
        if (datos[i].puntuacion > mayor.puntuacion) {
            mayor = datos[i];
        }
    }

    return mayor;
}
```

Se guarda el objeto completo, no solo el número, cuando se asigna
`mayor = datos[i]`.

## Funciones flecha

``` js
const duplicar = numero => numero * 2;

const sumar = (a, b) => {
    return a + b;
};
```

Si hay un único parámetro se pueden omitir los paréntesis. Si el cuerpo
tiene una sola expresión, se puede omitir `{}` y `return`.

------------------------------------------------------------------------

# 3. Arrays y sus métodos

Un array almacena varios valores ordenados.

``` js
const usuarios = [
    { nombre: "Ana", edad: 22, activo: true },
    { nombre: "Luis", edad: 17, activo: false },
    { nombre: "Marta", edad: 30, activo: true }
];
```

## `filter()`: seleccionar elementos

Devuelve un **nuevo array** con todos los elementos que cumplen la
condición.

``` js
const mayores = usuarios.filter(usuario => usuario.edad >= 18);
```

Estructura:

``` js
const resultado = array.filter(elemento => condicion);
```

Úsalo cuando el enunciado diga: filtrar, quedarse con los que cumplan,
obtener solo los activos, excluir los cerrados, etc.

## `map()`: transformar elementos

Devuelve un **nuevo array** con el resultado de transformar cada
elemento. Mantiene la cantidad de elementos.

``` js
const nombres = usuarios.map(usuario => usuario.nombre);
```

También puedes devolver objetos o textos calculados:

``` js
const etiquetas = usuarios.map(usuario =>
    usuario.nombre.toUpperCase() + " (" + usuario.edad + ")"
);
```

## Encadenar `filter()` y `map()`

Primero seleccionas y después transformas:

``` js
const resultado = usuarios
    .filter(usuario => usuario.activo === true)
    .map(usuario => usuario.nombre.toUpperCase());
```

Este patrón es muy habitual cuando piden obtener una lista que cumpla
una condición y devolverla con otro formato.

## `reduce()`: acumular un resultado

Convierte un array en un único resultado: un número, un objeto, un
texto, etc.

``` js
const sumaEdades = usuarios.reduce((acumulador, usuario) => {
    return acumulador + usuario.edad;
}, 0);
```

-   `acumulador`: resultado que se va construyendo.
-   `usuario`: elemento actual.
-   `0`: valor inicial del acumulador.

### Contar elementos que cumplen una condición

``` js
const activos = usuarios.reduce((contador, usuario) => {
    if (usuario.activo) {
        return contador + 1;
    }
    return contador;
}, 0);
```

Versión corta:

``` js
const activos = usuarios.reduce(
    (contador, usuario) => usuario.activo ? contador + 1 : contador,
    0
);
```

### Sumar solo determinados elementos

``` js
const suma = usuarios.reduce((total, usuario) => {
    if (usuario.activo) {
        return total + usuario.edad;
    }
    return total;
}, 0);
```

**Importante:** el valor inicial debe ser `0` cuando acumulas números,
`[]` cuando construyes un array y `{}` cuando construyes un objeto.

## `find()`: encontrar el primero

Devuelve el primer elemento que cumple la condición. Si no encuentra
ninguno, devuelve `undefined`.

``` js
const usuario = usuarios.find(u => u.nombre === "Luis");
```

## `some()`: comprobar si existe alguno

Devuelve `true` si al menos un elemento cumple la condición.

``` js
const hayMenores = usuarios.some(u => u.edad < 18);
```

## `forEach()`: ejecutar algo por cada elemento

No está pensado para construir un nuevo array ni devolver un resultado
acumulado.

``` js
usuarios.forEach(usuario => {
    console.log(usuario.nombre);
});
```

## Diferencias rápidas

  -----------------------------------------------------------------------
  Método                  Qué devuelve            Para qué sirve
  ----------------------- ----------------------- -----------------------
  `for`                   No devuelve             Recorrer controlando el
                          automáticamente un      índice
                          resultado               

  `forEach()`             `undefined`             Ejecutar instrucciones
                                                  por elemento

  `filter()`              Array                   Seleccionar varios
                                                  elementos

  `map()`                 Array                   Transformar todos los
                                                  elementos

  `find()`                Elemento o `undefined`  Encontrar el primero

  `some()`                Booleano                Saber si existe alguno

  `reduce()`              Un resultado acumulado  Sumar, contar o
                                                  construir un resultado
  -----------------------------------------------------------------------

## Operaciones frecuentes con arrays

``` js
lista.length;             // Número de elementos
lista.push(nuevo);        // Añade al final
lista.pop();              // Elimina el último
lista[0];                 // Primer elemento
Array.isArray(lista);     // Comprueba si es un array
```

------------------------------------------------------------------------

# 4. Objetos

Un objeto agrupa propiedades con nombre.

``` js
const producto = {
    nombre: "Teclado",
    precio: 25,
    disponible: true
};
```

Acceso a propiedades:

``` js
console.log(producto.nombre);
console.log(producto["precio"]);
```

Modificar:

``` js
producto.precio = 30;
producto.disponible = false;
```

Añadir o eliminar:

``` js
producto.stock = 10;
delete producto.stock;
```

En arrays de objetos, se accede primero al elemento y luego a su
propiedad:

``` js
console.log(usuarios[0].nombre);
```

------------------------------------------------------------------------

# 5. Strings y números útiles

## Métodos de texto

``` js
let nombre = "  ana pérez  ";

nombre.trim();         // "ana pérez": quita espacios de los extremos
nombre.toUpperCase();  // Mayúsculas
nombre.toLowerCase();  // Minúsculas
nombre.length;         // Longitud
```

Los métodos de texto devuelven un nuevo string; no modifican el
original.

## Números

``` js
let precio = 12.5;

precio.toFixed(2);       // "12.50" (devuelve texto)
parseFloat("12.50");     // 12.5
parseInt("12", 10);      // 12
Number("25");            // 25
```

`toFixed(2)` sirve para mostrar dos decimales, pero devuelve un string.
Para hacer operaciones, conserva el valor numérico y formatea al
mostrarlo.

Ejemplo de conversión de precio por minuto a precio por hora:

``` js
const precioHora = precioMinuto * 60;
const texto = precioHora.toFixed(2);
```

------------------------------------------------------------------------

# 6. DOM: seleccionar y modificar HTML

El DOM es la representación del HTML que JavaScript puede consultar y
modificar.

## Seleccionar elementos

``` js
const titulo = document.getElementById("titulo");
const boton = document.querySelector(".boton");
const elementos = document.querySelectorAll(".elemento");
```

-   `getElementById("id")`: busca por identificador.
-   `querySelector("selector")`: devuelve el primer elemento que
    coincide.
-   `querySelectorAll("selector")`: devuelve todos los que coinciden.

Selectores CSS habituales:

``` js
document.querySelector("#mi-id");  // ID
document.querySelector(".clase");  // Clase
document.querySelector("input");   // Etiqueta
```

## Leer y cambiar contenido

``` js
elemento.textContent = "Nuevo texto";
console.log(elemento.textContent);
```

Para formularios:

``` js
const campo = document.getElementById("email");
const valor = campo.value;
```

-   `textContent`: texto de un elemento.
-   `value`: valor introducido en un input, select o textarea.

## Clases CSS

``` js
elemento.classList.add("correcto");
elemento.classList.remove("error");
elemento.classList.toggle("oculto");
elemento.classList.contains("activo");
```

`toggle()` añade la clase si no está y la quita si ya está.

También permite forzar el estado:

``` js
elemento.classList.toggle("oculto", condicion);
```

Con `true` añade la clase; con `false` la elimina.

## Crear e insertar elementos

``` js
const tarjeta = document.createElement("article");
tarjeta.classList.add("tarjeta");

const titulo = document.createElement("h2");
titulo.textContent = "Producto";

tarjeta.appendChild(titulo);

const contenedor = document.getElementById("contenedor");
contenedor.appendChild(tarjeta);
```

O con `append()` para insertar varios nodos:

``` js
tarjeta.append(titulo, parrafo, boton);
```

## Crear muchos elementos eficientemente

Cuando hay que dibujar una lista, crea los elementos en un
`DocumentFragment` y añádelo al DOM una sola vez.

``` js
function pintarLista(datos) {
    const contenedor = document.getElementById("contenedor");
    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < datos.length; i++) {
        const elemento = document.createElement("p");
        elemento.textContent = datos[i].nombre;
        fragmento.appendChild(elemento);
    }

    contenedor.replaceChildren(fragmento);
}
```

-   `createDocumentFragment()`: contenedor temporal en memoria.
-   `appendChild()`: añade cada elemento al fragmento.
-   `replaceChildren()`: sustituye el contenido anterior por el nuevo.

Evita hacer `innerHTML +=` dentro de un bucle para crear muchos
elementos: reconstruye contenido repetidamente y puede provocar
problemas de rendimiento.

## Navegar por el DOM

``` js
elemento.closest(".tarjeta");       // Ancestro más cercano que coincide
elemento.querySelector("button");   // Descendiente que coincide
elemento.parentElement;             // Padre
contenedor.contains(elemento);      // Comprueba si está dentro
```

## Atributos `data-*` y `dataset`

HTML:

``` html
<button data-id="25">Editar</button>
```

JavaScript:

``` js
const id = boton.dataset.id;
```

`data-id` se consulta como `dataset.id`. `data-codigo` se consulta como
`dataset.codigo`.

------------------------------------------------------------------------

# 7. Eventos

Un evento permite ejecutar código cuando ocurre una acción: clic, envío
de formulario, escritura, carga, etc.

## `addEventListener()`

``` js
const boton = document.getElementById("boton");

boton.addEventListener("click", function () {
    console.log("Se ha pulsado");
});
```

Con función flecha:

``` js
boton.addEventListener("click", () => {
    console.log("Clic");
});
```

El primer argumento es el tipo de evento y el segundo la función que se
ejecutará.

## El objeto del evento

``` js
boton.addEventListener("click", function (e) {
    console.log(e.target);
});
```

`e` contiene información del evento. `e.target` es el elemento concreto
sobre el que se produjo el evento.

## Evitar el comportamiento predeterminado

En formularios, el navegador intenta enviar los datos y puede recargar
la página. Para controlar el envío con JavaScript:

``` js
formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    console.log("Formulario controlado por JavaScript");
});
```

## Delegación de eventos

En lugar de poner un listener a cada botón de una lista, se pone uno en
el contenedor padre. Es especialmente útil cuando los botones se crean
dinámicamente.

``` js
contenedor.addEventListener("click", function (e) {
    const boton = e.target.closest(".btn-eliminar");

    if (!boton || !contenedor.contains(boton)) {
        return;
    }

    const id = boton.dataset.id;
    console.log("Elemento seleccionado:", id);
});
```

Pasos:

1.  Escuchar el evento en el padre.
2.  Usar `e.target.closest()` para localizar el botón adecuado.
3.  Comprobar que se ha encontrado y que pertenece al contenedor.
4.  Obtener su identificador con `dataset`.
5.  Ejecutar la acción correspondiente.

------------------------------------------------------------------------

# 8. Formularios y validación

## Obtener los campos

``` js
const formulario = document.getElementById("formulario");
const campoNombre = document.getElementById("nombre");
const campoEmail = document.getElementById("email");
const aviso = document.getElementById("aviso");
```

El valor de un campo se obtiene con `.value`.

## Validar al enviar

``` js
formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = campoNombre.value.trim();

    if (nombre === "") {
        aviso.textContent = "El nombre es obligatorio";
        campoNombre.classList.add("error");
        return;
    }

    aviso.textContent = "";
    campoNombre.classList.remove("error");

    console.log("Formulario válido");
});
```

`return` permite salir de la función cuando se detecta un error. Si hay
varios campos, puedes validar cada uno y acumular errores antes de
decidir si continúas.

## Expresiones regulares (RegEx)

Una expresión regular describe un patrón de texto. Se utiliza con
`.test()`:

``` js
const patron = /^[A-Z]{3}\d{2}$/;

const correcto = patron.test("ABC12");
```

`test()` devuelve `true` o `false`.

### Símbolos habituales

  Símbolo    Significado
  ---------- -----------------------------------------------------
  `^`        Inicio del texto
  `$`        Final del texto
  `\d`       Un dígito del 0 al 9
  `\D`       Un carácter que no sea dígito
  `\w`       Carácter de palabra (letras básicas, números y `_`)
  `\s`       Espacio en blanco
  `.`        Cualquier carácter, salvo ciertos saltos de línea
  `[ABC]`    Un carácter entre A, B o C
  `[A-Z]`    Una letra mayúscula
  `[0-9]`    Un dígito
  `[^ABC]`   Un carácter que no sea A, B ni C
  `{3}`      Exactamente 3 repeticiones
  `{2,5}`    Entre 2 y 5 repeticiones
  `+`        Una o más repeticiones
  `*`        Cero o más repeticiones
  `?`        Cero o una repetición
  `\.`       Un punto literal
  `(...)`    Agrupa partes del patrón
  `|`        Alternativa: una cosa u otra

### Ejemplos generales

``` js
const soloDigitos = /^\d+$/;
const codigo = /^[A-Z]{2}-\d{4}$/;
const decimalDosCifras = /^\d+\.\d{2}$/;
const horaBasica = /^\d{2}:\d{2}$/;
```

Ojo: una hora con `^\d{2}:\d{2}$` solo comprueba la forma, no que sea
una hora real entre 00:00 y 23:59. Para validar el rango:

``` js
const horaValida = /^([01]\d|2[0-3]):[0-5]\d$/;
```

### Guardar varios patrones en un objeto

``` js
const VALIDACIONES = {
    codigo: /^[A-Z]{2}-\d{4}$/,
    telefono: /^\d{9}$/,
    precio: /^\d+\.\d{2}$/
};
```

Uso:

``` js
const codigoCorrecto = VALIDACIONES.codigo.test(campoCodigo.value);
```

### Aplicar estilos según el resultado

``` js
if (patron.test(campo.value)) {
    campo.classList.remove("error");
    campo.classList.add("correcto");
    mensaje.textContent = "";
} else {
    campo.classList.remove("correcto");
    campo.classList.add("error");
    mensaje.textContent = "Formato incorrecto";
}
```

------------------------------------------------------------------------

# 9. Almacenamiento web: localStorage y sessionStorage

Ambos almacenan pares clave-valor, pero guardan **cadenas de texto**.

## `localStorage`

Los datos permanecen aunque cierres el navegador, hasta que se borren.

``` js
localStorage.setItem("tema", "oscuro");

const tema = localStorage.getItem("tema");

localStorage.removeItem("tema");
localStorage.clear(); // Borra todo el almacenamiento del origen
```

## `sessionStorage`

Los datos duran durante la sesión de esa pestaña.

``` js
sessionStorage.setItem("visitas", "1");

const visitas = sessionStorage.getItem("visitas");
```

## Guardar arrays y objetos: JSON

No puedes guardar directamente un array u objeto como estructura en
`localStorage`; conviértelo a texto JSON.

### `JSON.stringify()`

Convierte objeto o array JavaScript a texto:

``` js
const usuario = { nombre: "Ana", edad: 24 };

localStorage.setItem("usuario", JSON.stringify(usuario));
```

### `JSON.parse()`

Convierte el texto JSON recuperado a objeto o array:

``` js
const texto = localStorage.getItem("usuario");

if (texto !== null) {
    const usuarioRecuperado = JSON.parse(texto);
}
```

Recuerda:

-   `stringify`: objeto/array → texto.
-   `parse`: texto → objeto/array.

## Crear un pequeño servicio de almacenamiento

Una forma ordenada de encapsular las operaciones es crear un objeto con
métodos:

``` js
const Almacen = {
    guardar(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (error) {
            console.error("No se pudieron guardar los datos:", error);
        }
    },

    obtener(clave) {
        try {
            const texto = localStorage.getItem(clave);

            if (texto === null) {
                return null;
            }

            return JSON.parse(texto);
        } catch (error) {
            console.error("No se pudieron leer los datos:", error);
            return null;
        }
    }
};
```

Uso:

``` js
Almacen.guardar("usuarios", usuarios);

const usuariosGuardados = Almacen.obtener("usuarios");
```

## `try...catch`

Se utiliza para capturar errores y evitar que interrumpan toda la
ejecución.

``` js
try {
    // Código que podría fallar
    const datos = JSON.parse(texto);
} catch (error) {
    // Qué hacer si se produce un error
    console.error(error);
}
```

Es importante especialmente al ejecutar `JSON.parse()`, porque el texto
podría estar corrupto.

## Recuperar datos cuando carga la página

``` js
document.addEventListener("DOMContentLoaded", function () {
    const datos = Almacen.obtener("usuarios");

    if (Array.isArray(datos)) {
        pintarLista(datos);
    }
});
```

-   `DOMContentLoaded`: se dispara cuando el HTML ya se ha analizado.
-   `Array.isArray(datos)`: comprueba que los datos recuperados son un
    array.

## Contador de sesión

``` js
let contador = Number(sessionStorage.getItem("contador") || 0);

contador++;

sessionStorage.setItem("contador", contador);
```

`getItem()` devuelve texto o `null`; `Number()` lo convierte a número.
El `|| 0` proporciona un valor inicial si no había nada guardado.

------------------------------------------------------------------------

# 10. Asincronía, promesas y Fetch

Una operación asíncrona puede tardar y no debe bloquear el resto del
programa. Por ejemplo, descargar un archivo.

## Promesas

Una promesa representa un resultado futuro. Puede estar pendiente,
resolverse o rechazarse.

``` js
const promesa = new Promise((resolve, reject) => {
    const correcto = true;

    if (correcto) {
        resolve("Operación completada");
    } else {
        reject(new Error("La operación ha fallado"));
    }
});
```

-   `resolve(valor)`: termina correctamente.
-   `reject(error)`: termina con error.

## `async` y `await`

`async` declara una función asíncrona. `await` espera a que una promesa
termine dentro de esa función.

``` js
async function obtenerDatos() {
    const resultado = await promesa;
    console.log(resultado);
}
```

En la práctica, combina `async/await` con `try/catch`.

## Fetch: solicitar un recurso

``` js
async function descargarDatos() {
    try {
        const respuesta = await fetch("datos.json");

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const datos = await respuesta.json();

        console.log(datos);
        return datos;

    } catch (error) {
        console.error("Error al descargar:", error);
        return null;
    }
}
```

### Qué hace cada parte

1.  `fetch("datos.json")`: realiza la petición HTTP y devuelve una
    promesa.
2.  `await`: espera la respuesta.
3.  `respuesta.ok`: indica si el estado HTTP fue satisfactorio.
4.  `throw new Error(...)`: genera un error si la respuesta HTTP no es
    correcta.
5.  `respuesta.status`: código HTTP, por ejemplo 404 o 500.
6.  `respuesta.json()`: lee el cuerpo y lo convierte a datos JavaScript;
    también es asíncrono, por eso lleva `await`.
7.  `catch`: captura errores de red, de conversión o los lanzados
    manualmente.

**Muy importante:** `fetch()` no entra automáticamente en `catch` por
recibir un HTTP 404. Por eso hay que comprobar `respuesta.ok`.

## Mostrar el estado de una descarga

``` js
async function cargar() {
    const visor = document.getElementById("estado");

    visor.textContent = "Cargando...";

    try {
        const respuesta = await fetch("datos.json");

        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }

        const datos = await respuesta.json();
        pintarLista(datos);
        visor.textContent = "";

    } catch (error) {
        visor.textContent = "No se pudieron cargar los datos";
        console.error(error);
    }
}
```

## Asociar Fetch a un botón

``` js
document.getElementById("btn-cargar")
    .addEventListener("click", cargar);
```

Puedes pasar la función directamente si no necesitas argumentos. Si
necesitas ejecutarla con argumentos:

``` js
boton.addEventListener("click", () => cargar("datos.json"));
```

------------------------------------------------------------------------

# 11. Cancelar una petición con AbortController

`AbortController` permite cancelar operaciones Fetch.

``` js
let controlador = null;

async function descargar() {
    controlador = new AbortController();

    try {
        const respuesta = await fetch("datos.json", {
            signal: controlador.signal
        });

        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }

        const datos = await respuesta.json();
        console.log(datos);

    } catch (error) {
        if (error.name === "AbortError") {
            console.log("Petición cancelada");
        } else {
            console.error("Error:", error);
        }
    }
}

function cancelarDescarga() {
    if (controlador) {
        controlador.abort();
    }
}
```

Puntos que debes recordar:

-   Crear el controlador antes de iniciar la petición.
-   Pasar `controlador.signal` en las opciones de `fetch`.
-   Llamar a `controlador.abort()` para cancelar.
-   Detectar la cancelación comprobando `error.name === "AbortError"`.
-   Mantener el controlador en una variable accesible desde la función
    de cancelar.

------------------------------------------------------------------------

# 12. Temporizadores y concurrencia

## `setTimeout()`

Ejecuta una función después de un tiempo, expresado en milisegundos.

``` js
setTimeout(() => {
    console.log("Han pasado dos segundos");
}, 2000);
```

## Crear una promesa con retraso

``` js
const espera = new Promise(resolve => {
    setTimeout(() => {
        resolve("Terminado");
    }, 1000);
});
```

Para rechazarla:

``` js
const operacion = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject(new Error("Fallo simulado"));
    }, 500);
});
```

## `Promise.all()`

Espera a que todas las promesas se resuelvan. Si una falla, la promesa
resultante se rechaza.

``` js
try {
    const resultados = await Promise.all([
        promesa1,
        promesa2,
        promesa3
    ]);

    console.log(resultados);
} catch (error) {
    console.error("Al menos una operación falló", error);
}
```

Úsalo cuando necesitas que todas las operaciones terminen correctamente
para continuar.

## `Promise.allSettled()`

Espera a que todas terminen, tanto si se resuelven como si se rechazan.
No falla simplemente porque una de ellas haya fallado.

``` js
const resultados = await Promise.allSettled([
    promesa1,
    promesa2,
    promesa3
]);

resultados.forEach(resultado => {
    if (resultado.status === "fulfilled") {
        console.log("Correcto:", resultado.value);
    } else {
        console.log("Fallido:", resultado.reason);
    }
});
```

Cada resultado tiene:

-   `status`: `"fulfilled"` o `"rejected"`.
-   `value`: valor devuelto si se resolvió.
-   `reason`: motivo del rechazo si falló.

## `Promise.any()`

Devuelve el resultado de la primera promesa que se resuelva
correctamente. Ignora los rechazos individuales mientras quede alguna
pendiente.

``` js
try {
    const ganador = await Promise.any([
        promesa1,
        promesa2,
        promesa3
    ]);

    console.log("Primera respuesta correcta:", ganador);
} catch (error) {
    console.error("Todas las promesas han fallado", error);
}
```

Si todas fallan, lanza un `AggregateError`.

## Diferencias entre métodos de Promise

  ------------------------------------------------------------------------
  Método                   Cuándo termina          Qué ocurre si una falla
  ------------------------ ----------------------- -----------------------
  `Promise.all()`          Cuando todas se         Rechaza al fallar una
                           resuelven o una falla   

  `Promise.allSettled()`   Cuando todas terminan   Devuelve el estado de
                                                   cada una

  `Promise.any()`          Cuando la primera se    Solo falla si todas
                           resuelve correctamente  fallan
                           o todas fallan          
  ------------------------------------------------------------------------

------------------------------------------------------------------------

# 13. Cargar datos JSON desde un proyecto web

Un archivo `.json` puede contener datos que se descargan con Fetch.

Ejemplo de `datos.json`:

``` json
[
    {
        "nombre": "Ana",
        "edad": 24,
        "activo": true
    },
    {
        "nombre": "Luis",
        "edad": 31,
        "activo": false
    }
]
```

Flujo habitual:

1.  El navegador solicita el archivo con `fetch("datos.json")`.
2.  Se comprueba `respuesta.ok`.
3.  Se convierte con `await respuesta.json()`.
4.  Se recibe un array u objeto JavaScript.
5.  Se procesa con funciones y métodos de arrays.
6.  Se representa en el DOM o se guarda en almacenamiento.

**No confundas:**

-   El fichero JSON es la fuente de datos.
-   El array JavaScript es la copia que el programa manipula en memoria.
-   `localStorage` es otra copia guardada en el navegador.
-   Cambiar el array o `localStorage` no modifica automáticamente el
    fichero JSON original.

Para que Fetch funcione correctamente, sirve el proyecto mediante HTTP.
Por ejemplo, desde la carpeta del proyecto:

``` bash
python -m http.server 8000
```

Después abre la dirección local que indique el servidor. No abras la
página con doble clic usando `file://`, porque Fetch puede no funcionar
correctamente en ese contexto.

------------------------------------------------------------------------

# 14. Consola y depuración

``` js
console.log("Mensaje", variable);
console.error("Ha ocurrido un error");
console.table(array);
```

-   `console.log()`: muestra información.
-   `console.error()`: muestra errores.
-   `console.table()`: representa arrays de objetos en forma de tabla.

Para comprobar qué contiene una variable, imprime su valor y revisa la
consola del navegador.

------------------------------------------------------------------------

# 15. Patrones de solución que conviene memorizar

## A. Si piden una función que recorra un array y calcule varias métricas

``` js
function calcularMetricas(datos) {
    let suma = 0;
    let cantidad = 0;
    let mayor = null;

    for (let i = 0; i < datos.length; i++) {
        const actual = datos[i];

        suma += actual.valor;

        if (actual.activo) {
            cantidad++;
        }

        if (mayor === null || actual.valor > mayor.valor) {
            mayor = actual;
        }
    }

    return {
        suma: suma,
        cantidad: cantidad,
        mayor: mayor
    };
}
```

## B. Si piden filtrar y devolver datos transformados

``` js
function obtenerEtiquetas(datos) {
    return datos
        .filter(dato => dato.activo)
        .map(dato => dato.nombre.toUpperCase());
}
```

## C. Si piden contar o sumar con `reduce()`

``` js
const total = datos.reduce((acumulador, dato) => {
    return acumulador + dato.valor;
}, 0);
```

## D. Si piden escuchar un formulario

``` js
formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    // Leer campos
    // Validar
    // Mostrar errores
    // Si todo está correcto, continuar
});
```

## E. Si piden dibujar una lista en el DOM

``` js
function dibujar(datos) {
    const contenedor = document.getElementById("contenedor");
    const fragmento = document.createDocumentFragment();

    datos.forEach(dato => {
        const li = document.createElement("li");
        li.textContent = dato.nombre;
        fragmento.appendChild(li);
    });

    contenedor.replaceChildren(fragmento);
}
```

## F. Si piden guardar y recuperar datos

``` js
localStorage.setItem("clave", JSON.stringify(datos));

const texto = localStorage.getItem("clave");
const datosRecuperados = texto ? JSON.parse(texto) : null;
```

En una solución robusta, protege el acceso y el `JSON.parse()` con
`try...catch`.

## G. Si piden descargar un JSON

``` js
async function cargarJSON() {
    try {
        const respuesta = await fetch("datos.json");

        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }

        const datos = await respuesta.json();
        return datos;

    } catch (error) {
        console.error(error);
        return null;
    }
}
```

## H. Si piden cancelar la descarga

Recuerda el patrón completo: crear `AbortController`, pasar `signal` a
Fetch, llamar a `abort()` desde el botón de cancelar y tratar
`AbortError` en el `catch`.

## I. Si piden ejecutar varias promesas

-   Todas deben salir bien: `Promise.all()`.
-   Quieres conocer el resultado de todas, incluso fallidas:
    `Promise.allSettled()`.
-   Te vale la primera que salga bien: `Promise.any()`.

------------------------------------------------------------------------

# 16. Errores típicos que debes evitar

1.  Olvidar `return` en una función que debe devolver un resultado.
2.  Usar `=` en una condición cuando querías comparar; usa `===`.
3.  Olvidar el valor inicial de `reduce()`.
4.  Confundir `map()` (transforma) con `filter()` (selecciona).
5.  Intentar usar `.value` en un elemento que no es un campo de
    formulario.
6.  Olvidar `e.preventDefault()` al controlar un `submit`.
7.  Usar `innerHTML +=` dentro de un bucle para crear listas.
8.  No comprobar si `find()` ha devuelto `undefined`.
9.  Olvidar `JSON.stringify()` al guardar objetos y `JSON.parse()` al
    recuperarlos.
10. No controlar que `getItem()` puede devolver `null`.
11. No proteger `JSON.parse()` con `try...catch` si el contenido puede
    estar corrupto.
12. Olvidar `await` delante de `fetch()` o `respuesta.json()`.
13. Olvidar comprobar `respuesta.ok`: Fetch no considera automáticamente
    un 404 como un rechazo.
14. No pasar `signal` a Fetch cuando quieres poder cancelar.
15. Confundir `Promise.allSettled()` con `Promise.all()`.
16. Olvidar que `toFixed()` devuelve texto.
17. No comprobar que un array tiene elementos antes de acceder a
    `datos[0]`.
18. Olvidar que `dataset.id` corresponde a `data-id`.

------------------------------------------------------------------------

# 17. Chuleta final: qué método usar

  -----------------------------------------------------------------------
  Si el enunciado dice...             Piensa en...
  ----------------------------------- -----------------------------------
  Recorrer con índice, calcular       `for`
  máximo o varias métricas            

  Seleccionar los que cumplen una     `filter()`
  condición                           

  Transformar todos los elementos     `map()`

  Seleccionar y después transformar   `filter().map()`

  Sumar o contar                      `reduce()`

  Encontrar el primer elemento        `find()`

  Comprobar si existe alguno          `some()`

  Ejecutar una acción por elemento    `forEach()`

  Convertir texto a mayúsculas        `toUpperCase()`

  Quitar espacios al principio y al   `trim()`
  final                               

  Mostrar dos decimales               `toFixed(2)`

  Seleccionar un elemento HTML por ID `getElementById()`

  Escuchar un clic o envío            `addEventListener()`

  Evitar el envío normal de un        `preventDefault()`
  formulario                          

  Validar un patrón                   RegEx + `.test()`

  Añadir o quitar estilos             `classList.add/remove/toggle()`

  Crear etiquetas HTML desde JS       `createElement()`

  Insertar muchos elementos de una    `createDocumentFragment()`
  vez                                 

  Buscar el botón pulsado dentro de   `closest()` + delegación
  un padre                            

  Guardar un objeto o array           `JSON.stringify()` + `setItem()`

  Recuperar un objeto o array         `getItem()` + `JSON.parse()`

  Ejecutar código cuando carga el     `DOMContentLoaded`
  HTML                                

  Capturar errores                    `try...catch`

  Descargar un recurso                `fetch()`

  Esperar una operación asíncrona     `async/await`

  Comprobar el estado HTTP            `respuesta.ok`

  Cancelar Fetch                      `AbortController`

  Esperar a todas las promesas y      `Promise.allSettled()`
  conocer cada resultado              

  Exigir que todas las promesas       `Promise.all()`
  salgan bien                         

  Obtener la primera promesa que      `Promise.any()`
  salga bien                          

  Ejecutar algo después de un retraso `setTimeout()`
  -----------------------------------------------------------------------

**Método de examen:** identifica primero el verbo del enunciado
(recorrer, filtrar, transformar, contar, validar, pintar, guardar,
descargar o cancelar). Después elige el patrón de esta tabla y adapta
los nombres de las variables y propiedades a los que te den. No
memorices los datos de un ejercicio: memoriza la estructura de la
solución.
