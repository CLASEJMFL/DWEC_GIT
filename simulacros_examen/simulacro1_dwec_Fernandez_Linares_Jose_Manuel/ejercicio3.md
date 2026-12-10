Ejercicio 3: Persistencia en Almacenamiento Web
Archivo: apellido1_apellido2_nombre_ejercicio3.js

Servicio seguro con try...catch: Implementa el objeto AlmacenFlota con los métodos
guardar(clave, valor) y obtener(clave) usando JSON.stringify() y JSON.parse() .

Envuelve la lectura en un bloque try...catch para capturar errores de sintaxis ante datos corruptos
sin detener la ejecución.

Módulo: Desarrollo Web en Entorno Cliente (2o DAW) · Simulacro de Examen 1 Página 3 de 4

3.0 Puntos

Sincronización bidireccional en localStorage: Guarda el array de vehículos bajo la clave
'dwec_flota_ev' cada vez que se descarguen datos o se cambie el estado de disponibilidad de un
vehículo. Al cargarse el documento ( DOMContentLoaded ), comprueba si existen datos previos en
localStorage y, de haberlos, recupéralos y llama a renderizarFlota() .
Auditoría de sesión en sessionStorage: Mantén un contador numérico bajo la clave
'cambiosSesion' en sessionStorage que se incremente en 1 cada vez que el usuario alterne el
estado de disponibilidad de un vehículo durante la sesión actual.

/*
 * GUÍA DEL EJERCICIO 3 — ALMACENAMIENTO WEB
 *
 * localStorage solo almacena cadenas. Por eso guardar() aplica
 * JSON.stringify() antes de setItem(), y obtener() aplica JSON.parse()
 * después de getItem() para recuperar un array/objeto utilizable por JS.
 *
 * La clave "dwec_flota_ev" identifica el conjunto de datos guardado.
 * Al cargar la página, se intenta recuperar esa clave. Array.isArray()
 * evita asignar a listaVehiculos un valor que no sea una lista válida.
 *
 * localStorage persiste al cerrar el navegador; sessionStorage, usado en
 * ejercicio2, dura únicamente durante la sesión de la pestaña.
 */