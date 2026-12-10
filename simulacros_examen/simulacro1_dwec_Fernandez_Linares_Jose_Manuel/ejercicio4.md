Ejercicio 4: Asincronía, Fetch y Concurrencia
Archivo: apellido1_apellido2_nombre_ejercicio4.js

Fetch local y control de estado HTTP: Al pulsar #btn-sincronizar , ejecuta una función asíncrona
( async/await ) que solicite 'flota.json' . Verifica obligatoriamente if (!respuesta.ok)
lanzando un error con el código de estado HTTP. 

Muestra 'Sincronizando telemetría de flota...' en #visor-estado mientras la petición esté en curso; al finalizar con éxito, limpia el
mensaje, renderiza las tarjetas y guarda en localStorage .

Cancelación con AbortController: Instancia un AbortController y pasa su signal en las opciones
de fetch() . 

Al pulsar #btn-cancelar-sync , aborta la descarga activa con abort() y captura en el
bloque catch el error AbortError para informar en #visor-estado de que la sincronización fue
cancelada por el usuario.

Comprobación concurrente con Promise.allSettled: Al pulsar #btn-ping-sensores , lanza 3
promesas en paralelo mediante Promise.allSettled() : 
    1) fetch('flota.json') parseado a JSON, 

    2) una promesa con setTimeout de 600 ms que resuelva con { subsistema: 'Módulo
    GPS', estado: 'OK' } , y 

    3) una promesa que tras 300 ms rechace con new Error('Fallo en pasarela de pagos') . 

Recorre el array de resultados e imprime en consola un resumen indicando qué subsistemas respondieron ( fulfilled ) y cuáles fallaron ( rejected ).


/*
 * GUÍA DEL EJERCICIO 4 — FETCH, ASYNC/AWAIT Y PROMESAS
 *
 * flota.json es un archivo de datos estático situado en la misma carpeta
 * que index.html. fetch("flota.json") solicita ese recurso por una ruta
 * relativa; response.json() convierte el cuerpo JSON en un array JS.
 *
 * La descarga sustituye el contenido de listaVehiculos, vuelve a dibujar
 * las tarjetas y guarda la copia recibida en localStorage. AbortController
 * permite cancelar la petición mediante la propiedad signal.
 *
 * comprobarSensores() demuestra concurrencia con Promise.allSettled():
 * lanza tres tareas en paralelo y espera a que TODAS terminen, tanto si
 * se resuelven como si se rechazan. Así se puede informar de cada resultado
 * sin que el fallo de una tarea oculte las demás.
 */