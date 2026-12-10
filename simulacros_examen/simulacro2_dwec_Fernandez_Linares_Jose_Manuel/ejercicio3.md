Ejercicio 3: Persistencia en LocalStorage y Sesión
Archivo: apellido1_apellido2_nombre_ejercicio3.js
Módulo seguro con try...catch: Crea el objeto MemoriaLocal con los métodos set(clave, valor)
y get(clave) serializando con JSON.stringify() y deserializando con JSON.parse() . Protege la
lectura con try...catch ante posibles datos corruptos.
Persistencia bidireccional: Guarda la cola de tickets en localStorage bajo la clave
'helpdesk_cola' cada vez que se cargue el archivo JSON o se cierre un ticket. Al cargar la web
( DOMContentLoaded ), recupera los datos si existen y llama a dibujarCola() .

Módulo: Desarrollo Web en Entorno Cliente (2o DAW) · Simulacro de Examen 2 Página 3 de 4

3.0 Puntos
Registro de actividad en sessionStorage: Guarda en sessionStorage la clave 'ultimaAccion' con
la hora formateada ( new Date().toLocaleTimeString() ) cada vez que el técnico cierre una
incidencia.

# Ejercicio 3 - Almacenamiento web

## ¿Qué hace este ejercicio?

Este ejercicio permite guardar y recuperar información utilizando `localStorage` del navegador. En este caso, los datos que se almacenan son los tickets de la aplicación.

## 1. Objeto `MemoriaLocal`

Se crea un objeto llamado `MemoriaLocal` que contiene dos métodos: `set()` y `get()`.

### `set(clave, valor)`

Guarda información en el almacenamiento local del navegador.

1. Recibe una clave y un valor.
2. Utiliza `JSON.stringify()` para convertir el valor de JavaScript en una cadena JSON.
3. Utiliza `localStorage.setItem()` para guardar esa cadena.
4. Si ocurre un error, lo captura con `try/catch` y lo muestra en la consola.

### `get(clave)`

Recupera información guardada en el almacenamiento local.

1. Recibe la clave del dato que se quiere recuperar.
2. Utiliza `localStorage.getItem()` para obtener el contenido.
3. Si no existe esa clave, devuelve `null`.
4. Si existe, utiliza `JSON.parse()` para convertir la cadena JSON en un valor de JavaScript.
5. Si ocurre un error, lo muestra en la consola y devuelve `null`.

## 2. Recuperar los tickets al cargar la página

Se utiliza el evento `DOMContentLoaded`, que se ejecuta cuando el documento HTML ya se ha cargado y puede manipularse.

Cuando se dispara el evento:

1. Se llama a `MemoriaLocal.get("helpdesk_cola")` para recuperar los tickets guardados.
2. Se utiliza `Array.isArray()` para comprobar que el resultado sea un array.
3. Si es un array, se llama a `dibujarCola(ticketsGuardados)` para mostrar los tickets en la página.
4. Si no hay datos o el resultado no es un array, se muestra un mensaje en la consola.

## 3. Métodos y conceptos utilizados

| Elemento | Función |
|---|---|
| `localStorage.setItem()` | Guarda un dato en el almacenamiento local. |
| `localStorage.getItem()` | Recupera un dato mediante su clave. |
| `JSON.stringify()` | Convierte un valor de JavaScript en una cadena JSON. |
| `JSON.parse()` | Convierte una cadena JSON en un valor de JavaScript. |
| `try/catch` | Captura errores para que no interrumpan la ejecución. |
| `DOMContentLoaded` | Detecta cuándo el documento HTML está cargado. |
| `Array.isArray()` | Comprueba si un valor es un array. |
| `dibujarCola()` | Muestra los tickets en la página; pertenece a otra parte del proyecto. |

## 4. ¿Por qué se utiliza JSON?

`localStorage` almacena los datos como cadenas de texto. Por eso, antes de guardar un array u objeto se utiliza `JSON.stringify()`. Al recuperarlo, se utiliza `JSON.parse()` para volver a obtener el valor de JavaScript.

## 5. Relación con el ejercicio 4

El ejercicio 4 utiliza `MemoriaLocal.set("helpdesk_cola", datosTickets)` para guardar los tickets que recibe del servidor. Este ejercicio 3 proporciona los métodos para guardar y recuperar esos datos.

Así, cuando se vuelve a cargar la página, el evento `DOMContentLoaded` intenta recuperar la cola guardada y mostrarla sin tener que solicitarla de nuevo al servidor.
