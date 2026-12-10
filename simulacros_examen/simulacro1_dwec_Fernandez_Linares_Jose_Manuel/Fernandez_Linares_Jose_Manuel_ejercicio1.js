
/*
 * GUÍA DEL EJERCICIO 1 — ALGORITMIA Y ARRAYS
 *
 * Este archivo trabaja con listaVehiculos, un array compartido que se declara
 * aquí y que los ejercicios 2, 3 y 4 consultan o modifican.
 *
 * auditarBaterias() usa un for clásico porque permite recorrer el array con
 * un índice y acumular tres datos: suma de baterías, vehículo con más km y
 * número de vehículos por debajo del 20 %.
 *
 * generarEtiquetasTarifa() encadena filter() y map():
 * - filter() descarta los vehículos que no están disponibles.
 * - map() transforma cada vehículo restante en una etiqueta legible.
 * La tarifa está expresada por minuto; multiplicar por 60 la convierte a €/h.
 *
 * El botón no contiene los datos: únicamente ejecuta las funciones con el
 * estado actual de listaVehiculos y vuelca los resultados en la consola.
 */


// ==========================================
// EJERCICIO 1: ALGORITMIA Y ARRAYS
// ==========================================

// Array compartido por los cuatro ejercicios
let listaVehiculos = [];

// ------------------------------------------
// 1. AUDITAR BATERÍAS
// ------------------------------------------

function auditarBaterias(listaVehiculos) {

    let sumaBaterias = 0;
    let vehiculoMasKm = null;
    let recargaUrgente = 0;

    // Bucle tradicional obligatorio
    for (let i = 0; i < listaVehiculos.length; i++) {

        let vehiculo = listaVehiculos[i];

        sumaBaterias += vehiculo.bateria;

        if (vehiculoMasKm === null ||
            vehiculo.km > vehiculoMasKm.km) {

            vehiculoMasKm = vehiculo;
        }

        if (vehiculo.bateria < 20) {
            recargaUrgente++;
        }
    }

    let media = listaVehiculos.length > 0
        ? sumaBaterias / listaVehiculos.length
        : 0;

    return {
        porcentajeMedioBateria: media,
        vehiculoMasKilometros: vehiculoMasKm,
        vehiculosRecargaUrgente: recargaUrgente
    };
}


// ------------------------------------------
// 2. GENERAR ETIQUETAS DE TARIFA
// ------------------------------------------

function generarEtiquetasTarifa(listaVehiculos) {

    return listaVehiculos

        .filter(vehiculo => vehiculo.disponible === true)

        .map(vehiculo => {

            let precioHora = vehiculo.tarifaMinuto * 60;

            return `${vehiculo.modelo.toUpperCase()} -> ${precioHora.toFixed(2)} €/hora`;
        });
}


// ------------------------------------------
// 3. EVENTO DEL BOTÓN
// ------------------------------------------

document.getElementById("btn-telemetria")
    .addEventListener("click", function () {

        let auditoria = auditarBaterias(listaVehiculos);

        console.log("===== AUDITORÍA DE FLOTA =====");

        console.log("Media de batería:",
            auditoria.porcentajeMedioBateria.toFixed(2) + "%");

        console.log("Vehículo con más kilómetros:",
            auditoria.vehiculoMasKilometros);

        console.log("Vehículos con recarga urgente:",
            auditoria.vehiculosRecargaUrgente);

        console.log("===== TARIFAS DISPONIBLES =====");

        let etiquetas = generarEtiquetasTarifa(listaVehiculos);

        console.table(etiquetas);
    });
