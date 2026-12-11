// ARRAY COMPARTIDO
let listaVehiculos = [];

// MAIN: cargar los vehículos
fetch("flota.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        return response.json();
    })
    .then(datos => {
        listaVehiculos = datos;
        console.log("Vehículos cargados:", listaVehiculos);
    })
    .catch(error => {
        console.error("Error al cargar el JSON:", error.message);
    });

// MAIN: evento del botón de telemetría
document.getElementById("btn-telemetria")
    .addEventListener("click", function () {

        const auditoria = auditarBaterias(listaVehiculos);

        console.log("===== AUDITORÍA DE FLOTA =====");
        console.log("Media de batería:",auditoria.porcentajeMedioBateria.toFixed(2) + "%");
        console.log("Vehículo con más kilómetros:",auditoria.vehiculoMasKilometros);
        console.log("Vehículos con recarga urgente:",auditoria.vehiculosRecargaUrgente);

        console.log("===== TARIFAS DISPONIBLES =====");

        const etiquetas = generarEtiquetasTarifa(listaVehiculos);
        console.table(etiquetas);
    });

// FUNCIONES AUXILIARES

function auditarBaterias(listaVehiculos) {
    let sumaBaterias = 0;
    let vehiculoMasKm = null;
    let recargaUrgente = 0;

    // Se utiliza un for clásico porque lo exige el ejercicio.
    for (let i = 0; i < listaVehiculos.length; i++) {
        const vehiculo = listaVehiculos[i];

        sumaBaterias += vehiculo.bateria;

        if (vehiculoMasKm === null || vehiculo.km > vehiculoMasKm.km) {
            vehiculoMasKm = vehiculo;
        }

        if (vehiculo.bateria < 20) {
            recargaUrgente++;
        }
    }

    /*
    FOR EACH:

    forEach() permite recorrer todos los elementos de un array ejecutando
    una función por cada elemento.

    En este ejercicio podría sustituir al for clásico para recorrer
    listaVehiculos y calcular:
    - La suma de las baterías.
    - El vehículo con más kilómetros.
    - El número de vehículos con menos del 20% de batería.

    Sintaxis:
    listaVehiculos.forEach((vehiculo, indice) => {
        // Operaciones con cada vehículo
    });

    - vehiculo: vehículo que se está recorriendo.
    - indice: posición del vehículo en el array.
    - No devuelve un nuevo array.
    - No se puede utilizar break para detener el recorrido.

    Ejemplo:
    listaVehiculos.forEach(vehiculo => {
        sumaBaterias += vehiculo.bateria;
    });
    */

    let media;

    if (listaVehiculos.length > 0) {
        media = sumaBaterias / listaVehiculos.length;
    } else {
        media = 0;
    }
    /*
        const media = listaVehiculos.length > 0
            ? sumaBaterias / listaVehiculos.length
            : 0;
    */
    return {
        porcentajeMedioBateria: media,
        vehiculoMasKilometros: vehiculoMasKm,
        vehiculosRecargaUrgente: recargaUrgente
    };
}

function generarEtiquetasTarifa(listaVehiculos) {
    return listaVehiculos
        .filter(vehiculo => vehiculo.disponible === true)
        .map(vehiculo => {
            const precioHora = vehiculo.tarifaMinuto * 60;

            return `${vehiculo.modelo.toUpperCase()} -> ${precioHora.toFixed(2)} €/hora`;
        });
}