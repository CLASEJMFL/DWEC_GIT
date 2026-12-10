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