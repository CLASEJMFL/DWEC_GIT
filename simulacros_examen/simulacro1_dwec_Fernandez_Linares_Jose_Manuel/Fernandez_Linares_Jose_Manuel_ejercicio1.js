// Array compartido por los cuatro ejercicios
let listaVehiculos = [];

fetch("flota.json")
    .then(response => response.json())
    .then(datos => {
        listaVehiculos = datos;
        console.log("Vehículos cargados:", listaVehiculos);
    })
    .catch(error => {
        console.log("Error al cargar el JSON:", error);
});

// ------------------------------------------
// 3. EVENTO DEL BOTÓN
// ------------------------------------------

document.getElementById("btn-telemetria")
    .addEventListener("click", function () {

        let auditoria = auditarBaterias(listaVehiculos);

        console.log("===== AUDITORÍA DE FLOTA =====");

        console.log("Media de batería:",auditoria.porcentajeMedioBateria.toFixed(2) + "%");

        console.log("Vehículo con más kilómetros:",auditoria.vehiculoMasKilometros);

        console.log("Vehículos con recarga urgente:",auditoria.vehiculosRecargaUrgente);

        console.log("===== TARIFAS DISPONIBLES =====");

        let etiquetas = generarEtiquetasTarifa(listaVehiculos);

        console.table(etiquetas);
});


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