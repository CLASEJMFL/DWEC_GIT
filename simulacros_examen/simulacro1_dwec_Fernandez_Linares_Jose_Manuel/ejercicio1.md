Ejercicio 1: Lógica Pura y Procesamiento de Datos

Archivo: apellido1_apellido2_nombre_ejercicio1.js · Trabaja en memoria pura sin tocar el DOM.

Bucle tradicional: Implementa analizarRendimiento(arrayTickets) recorriendo los tickets
mediante un bucle for clásico (prohibido usar .reduce() o .forEach() en esta función). 

Calculay devuelve un objeto con: el total de minutos invertidos en todos los tickets, el objeto completo del
ticket con mayor coste económico ( (minutosResolucion / 60) * costeHora ) y el número de
tickets que aún siguen sin resolver ( resuelto === false ).

Transformación funcional: Implementa formatearTecnicosActivos(arrayTickets) encadenando
.filter() y .map() para devolver únicamente los tickets no resueltos, eliminando espacios
sobrantes del nombre con .trim() , pasando texto a mayúsculas y devolviendo strings con el
formato: "[CRITICA] ELENA TORRES - 2.00h" .
Botón de prueba: Vincula el evento click de #btn-metricas para ejecutar ambas funciones y
mostrar los resultados en consola ( console.table ).