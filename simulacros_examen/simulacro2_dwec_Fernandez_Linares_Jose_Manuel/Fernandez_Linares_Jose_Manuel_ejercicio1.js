/*
 * GUÍA DEL EJERCICIO 1 — MÉTRICAS Y ARRAYS
 *
 * El archivo tickets.json es la fuente de datos de este ejercicio.
 * Al pulsar el botón, fetch() pide ese archivo, response.ok comprueba el
 * estado HTTP y response.json() transforma el contenido en un array de
 * objetos JavaScript. No se escribe el JSON a mano dentro del programa.
 *
 * analizarRendimiento() recorre el array con un for clásico y calcula
 * minutos totales, ticket de mayor coste y tickets pendientes.
 * formatearTecnicosActivos() filtra los pendientes y después transforma
 * cada objeto en una cadena con filter() + map().
 *
 * Las dos funciones reciben el array como parámetro: así no dependen de
 * una variable global ni necesitan conocer de dónde proceden los datos.
 */


// ======================================================
// EJERCICIO 1 - ALGORITMIA Y ARRAYS
// Archivo: Fernandez_Linares_Jose_Manuel_ejercicio1.js
// ======================================================


// ------------------------------------------------------
// FUNCIÓN 1: analizarRendimiento(arrayTickets)
// ------------------------------------------------------

// Esta función recibe un array de tickets y calcula:
// 1. El total de minutos invertidos.
// 2. El ticket que tiene el mayor coste económico.
// 3. El número de tickets que todavía no están resueltos.
//
// IMPORTANTE:
// El enunciado exige utilizar un bucle for clásico.
// Por eso NO utilizamos reduce() ni forEach() aquí.

function analizarRendimiento(arrayTickets) {

    // Variable para acumular todos los minutos.6
    let totalMinutos = 0;

    // Aquí guardaremos el objeto del ticket más caro.
    // Inicialmente no tenemos ningún ticket.
    let ticketMayorCoste = null;

    // Guardamos el mayor coste encontrado.
    let mayorCoste = 0;

    // Contador de tickets pendientes de resolver.
    let ticketsSinResolver = 0;


    // Recorremos todos los elementos del array.
    for (let i = 0; i < arrayTickets.length; i++) {

        // Guardamos el ticket actual.
        const ticket = arrayTickets[i];


        // 1. Sumamos los minutos de resolución.
        totalMinutos += ticket.minutosResolucion;


        // 2. Calculamos el coste económico del ticket.
        //
        // Fórmula:
        // (minutos / 60) * coste por hora
        //
        // Dividimos entre 60 porque el coste está expresado
        // en horas y los minutos deben convertirse a horas.

        const coste = (ticket.minutosResolucion / 60) * ticket.costeHora;


        // Comprobamos si es el ticket más caro.
        //
        // Si ticketMayorCoste es null significa que todavía
        // no hemos encontrado ningún ticket anterior.

        if (ticketMayorCoste === null || coste > mayorCoste) {

            mayorCoste = coste;

            // Guardamos el objeto completo, no solamente el código.
            ticketMayorCoste = ticket;

        }


        // 3. Comprobamos si el ticket sigue sin resolverse.
        //
        // Solo contamos los que tienen resuelto === false.

        if (ticket.resuelto === false) {

            ticketsSinResolver++;

        }

    }


    // Devolvemos un objeto con todos los resultados.
    return {

        totalMinutos: totalMinutos,

        ticketMayorCoste: ticketMayorCoste,

        ticketsSinResolver: ticketsSinResolver

    };

}


// ------------------------------------------------------
// FUNCIÓN 2: formatearTecnicosActivos(arrayTickets)
// ------------------------------------------------------

// Esta función devuelve únicamente los tickets pendientes.
//
// El enunciado exige encadenar:
// 1. filter() para seleccionar los tickets pendientes.
// 2. map() para transformar los datos en strings.
//
// También utilizamos:
// - trim() para eliminar espacios sobrantes.
// - toUpperCase() para poner los nombres en mayúsculas.
// - toFixed(2) para mostrar las horas con dos decimales.

function formatearTecnicosActivos(arrayTickets) {

    return arrayTickets

        // FILTER:
        // Nos quedamos solamente con los tickets no resueltos.
        .filter(ticket => ticket.resuelto === false)

        // MAP:
        // Transformamos cada ticket en una cadena de texto.
        .map(ticket => {

            // Eliminamos espacios y convertimos el nombre a mayúsculas.
            const tecnico = ticket.tecnico.trim().toUpperCase();

            // Convertimos los minutos a horas.
            // toFixed(2) muestra exactamente dos decimales.
            const horas = (ticket.minutosResolucion / 60).toFixed(2);

            // Devolvemos el formato solicitado en el examen.
            return `[${ticket.prioridad.toUpperCase()}] ${tecnico} - ${horas}h`;

        });

}


// ------------------------------------------------------
// FUNCIÓN 3: Evento del botón de métricas
// ------------------------------------------------------

// Seleccionamos el botón mediante su ID.
const botonMetricas = document.getElementById("btn-metricas");


// Escuchamos el evento click.
botonMetricas.addEventListener("click", async function() {

    try {

        // Solicitamos el archivo tickets.json.
        // Utilizamos fetch() porque queremos leer los datos.
        const respuesta = await fetch("tickets.json");


        // Comprobamos que la respuesta HTTP sea correcta.
        if (!respuesta.ok) {

            throw new Error("Error HTTP: " + respuesta.status);

        }


        // Convertimos la respuesta a un objeto JavaScript.
        const datosTickets = await respuesta.json();


        // Ejecutamos la primera función.
        const resultadoRendimiento = analizarRendimiento(datosTickets);


        // Ejecutamos la segunda función.
        const tecnicosActivos = formatearTecnicosActivos(datosTickets);


        // Mostramos los resultados en consola.
        console.log("===== MÉTRICAS DE RENDIMIENTO =====");

        console.table(resultadoRendimiento);


        console.log("===== TÉCNICOS ACTIVOS =====");

        console.table(tecnicosActivos);


    } catch (error) {

        // Si ocurre algún error, lo mostramos en consola.
        console.error("Error al calcular las métricas:", error.message);

    }

});