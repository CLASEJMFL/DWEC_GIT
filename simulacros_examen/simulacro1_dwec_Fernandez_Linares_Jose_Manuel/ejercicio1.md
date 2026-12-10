Ejercicio 1: Algoritmia y Tratamiento de Arrays
Archivo: apellido1_apellido2_nombre_ejercicio1.js · Trabaja en memoria pura sin manipular el DOM.
Bucle tradicional: Implementa auditarBaterias(listaVehiculos) recorriendo el array mediante un
bucle for o while clásico (prohibido usar métodos de orden superior como .filter() o
.reduce() en esta función). Debe calcular y devolver un objeto con: el porcentaje medio de batería de
toda la flota, el objeto completo del vehículo con más kilómetros acumulados y el número total de
vehículos que necesitan recarga urgente ( bateria < 20 ).
Transformación funcional: Implementa generarEtiquetasTarifa(listaVehiculos) encadenando
.filter() y .map() para obtener un array de strings únicamente de los vehículos disponibles
( disponible === true ). Cada string debe mostrar el modelo en mayúsculas y el precio por hora (60
minutos) con 2 decimales: "SEAT MII ELECTRIC -> 15.60 €/hora" .
Ejecución de prueba: Asocia un evento click al botón #btn-telemetria que invoque ambas
funciones sobre los datos y muestre los resultados por consola ( console.log / console.table ).


# Ejercicio - Telemetría y tarifas de vehículos

## 1. Objetivo

Este ejercicio trabaja con arrays, bucles, funciones, métodos de arrays y la carga de datos mediante `fetch()`. Los datos de los vehículos se obtienen del archivo `flota.json`.

## 2. Array compartido

```javascript
let listaVehiculos = [];
```

Es el array donde se guardan los vehículos recuperados del archivo JSON. Las funciones de auditoría y tarifas utilizan este mismo array.

## 3. Carga de datos con Fetch

```javascript
fetch("flota.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        return response.json();
    })
    .then(datos => {
        listaVehiculos = datos;
    })
    .catch(error => {
        console.error(error.message);
    });
```

- `fetch()` solicita el archivo `flota.json`.
- `response.ok` comprueba si la respuesta HTTP ha sido correcta.
- `response.json()` convierte el contenido JSON en datos JavaScript.
- `then()` ejecuta los pasos cuando la promesa se resuelve.
- `catch()` captura los errores de la petición o del procesamiento.

## 4. Evento del botón

El botón `btn-telemetria` ejecuta las dos funciones principales:

1. `auditarBaterias(listaVehiculos)` calcula las métricas de la flota.
2. `generarEtiquetasTarifa(listaVehiculos)` crea las etiquetas de precio de los vehículos disponibles.

Los resultados se muestran en la consola mediante `console.log()` y `console.table()`.

## 5. Función `auditarBaterias()`

Esta función recorre el array con un bucle `for` clásico y calcula tres resultados:

- **Media de batería:** suma los porcentajes de batería y divide el total entre el número de vehículos.
- **Vehículo con más kilómetros:** compara el kilometraje de cada vehículo y conserva el que tenga el valor más alto.
- **Recargas urgentes:** cuenta los vehículos cuya batería es inferior al 20 %.

La función devuelve un objeto con las propiedades `porcentajeMedioBateria`, `vehiculoMasKilometros` y `vehiculosRecargaUrgente`.

El operador ternario comprueba si el array tiene elementos antes de calcular la media. Si está vacío, devuelve `0` y evita dividir entre cero.

## 6. Función `generarEtiquetasTarifa()`

Esta función utiliza dos métodos encadenados:

### `filter()`

Selecciona únicamente los vehículos cuyo valor `disponible` sea `true`.

### `map()`

Transforma cada vehículo disponible en una cadena con su modelo y su precio por hora.

El precio por hora se calcula multiplicando `tarifaMinuto` por 60.

- `toUpperCase()` convierte el modelo a mayúsculas.
- `toFixed(2)` muestra el precio con dos decimales.
- Las plantillas literales permiten combinar texto y variables con `${...}`.

## 7. Conceptos que debes recordar

| Concepto | Para qué sirve |
|---|---|
| `fetch()` | Solicita el archivo JSON. |
| `then()` | Procesa el resultado de una promesa. |
| `catch()` | Captura errores. |
| `for` | Recorre el array mediante un índice. |
| `if` | Comprueba condiciones. |
| `filter()` | Filtra los vehículos disponibles. |
| `map()` | Transforma los vehículos en etiquetas. |
| `toFixed(2)` | Formatea un número con dos decimales. |
| `toUpperCase()` | Convierte texto a mayúsculas. |
| `return` | Devuelve el resultado de una función. |

## 8. Requisitos del HTML y del proyecto

- Debe existir un botón con `id="btn-telemetria"`.
- El archivo `flota.json` debe estar disponible en la ruta indicada.
- Cada vehículo debe tener las propiedades `bateria`, `km`, `disponible`, `tarifaMinuto` y `modelo`.
- La página debe ejecutarse desde un servidor local o web para que `fetch()` pueda cargar el JSON correctamente.
