# Ejercicio 1: Algoritmia y Tratamiento de Arrays

**Archivo:** `apellido1_apellido2_nombre_ejercicio1.js`

Trabaja en memoria pura sin manipular el DOM, salvo para asociar el evento al botón de ejecución.

## 1. Bucle tradicional

Implementa `auditarBaterias(listaVehiculos)` recorriendo el array mediante un bucle `for` o `while` clásico (prohibido usar métodos de orden superior como `.filter()` o `.reduce()` en esta función).

Debe calcular y devolver un objeto con las siguientes propiedades:

- **porcentajeMedioBateria:** porcentaje medio de batería de toda la flota. Para calcularlo, se deben sumar los porcentajes de batería y dividir el resultado entre el número total de vehículos.
- **vehiculoMasKilometros:** objeto completo del vehículo que tenga más kilómetros acumulados. Se debe comparar el kilometraje de cada vehículo y conservar el que tenga el valor más alto.
- **vehiculosRecargaUrgente:** número total de vehículos que necesitan recarga urgente, es decir, aquellos cuya batería sea inferior al 20 % (`bateria < 20`).

Si el array está vacío, el porcentaje medio de batería debe ser `0` para evitar dividir entre cero.

## 2. Transformación funcional

Implementa `generarEtiquetasTarifa(listaVehiculos)` encadenando los métodos `.filter()` y `.map()` para obtener un array de strings únicamente de los vehículos disponibles (`disponible === true`).

Cada string debe mostrar el modelo en mayúsculas y el precio por hora (60 minutos) con 2 decimales.

Para ello:

- **filter():** selecciona únicamente los vehículos disponibles.
- **map():** transforma cada vehículo en una cadena de texto.
- **toUpperCase():** convierte el modelo a mayúsculas.
- **toFixed(2):** muestra el precio con dos decimales.
- El precio por hora se calcula multiplicando `tarifaMinuto` por 60.

Ejemplo de resultado:

`"SEAT MII ELECTRIC -> 15.60 €/hora"`

## 3. Carga de datos con Fetch

Utiliza `fetch("flota.json")` para obtener los datos de los vehículos desde el archivo JSON.

El array compartido será:

`let listaVehiculos = [];`

La petición debe realizar los siguientes pasos:

1. Solicitar el archivo `flota.json` mediante `fetch()`.
2. Comprobar con `response.ok` si la respuesta HTTP ha sido correcta.
3. Utilizar `response.json()` para convertir el contenido JSON en datos JavaScript.
4. Guardar los datos recuperados en `listaVehiculos`.
5. Utilizar `.catch()` para capturar y mostrar los posibles errores mediante `console.error()`.

La página debe ejecutarse desde un servidor local o web para que `fetch()` pueda cargar correctamente el archivo JSON.

## 4. Ejecución de prueba

Asocia un evento `click` al botón `#btn-telemetria` que invoque ambas funciones sobre los datos cargados.

Al pulsar el botón:

1. Ejecutar `auditarBaterias(listaVehiculos)` para calcular las métricas de la flota.
2. Mostrar los resultados de la auditoría mediante `console.log()` y `console.table()`.
3. Ejecutar `generarEtiquetasTarifa(listaVehiculos)` para obtener las etiquetas de tarifas.
4. Mostrar las etiquetas generadas mediante `console.table()`.

El HTML debe contener un botón con `id="btn-telemetria"`.

## 5. Requisitos de los datos

Cada vehículo del archivo `flota.json` debe contener las siguientes propiedades:

| Propiedad | Descripción |
|---|---|
| `matricula` | Matrícula del vehículo. |
| `modelo` | Modelo del vehículo. |
| `bateria` | Porcentaje de batería disponible. |
| `km` | Kilómetros acumulados. |
| `tarifaMinuto` | Precio por minuto del vehículo. |
| `disponible` | Indica si el vehículo está disponible (`true` o `false`). |

## 6. Conceptos que se trabajan

| Concepto | Utilidad |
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

## 7. Condiciones de entrega

- El archivo JavaScript debe llamarse `apellido1_apellido2_nombre_ejercicio1.js`.
- Los datos deben obtenerse desde `flota.json`.
- La función `auditarBaterias()` debe utilizar obligatoriamente un bucle tradicional.
- La función `generarEtiquetasTarifa()` debe utilizar `.filter()` y `.map()`.
- Los resultados deben mostrarse por consola.
- Debe existir el botón `#btn-telemetria` para ejecutar las funciones.
- No se deben utilizar métodos de manipulación del DOM para mostrar los resultados.