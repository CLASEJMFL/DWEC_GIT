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