const Vehiculos = [
    { "matricula": "1234-KLM", "modelo": "Seat Mii Electric", "bateria": 82, "km": 14500,
    "tarifaMinuto": 0.26, "disponible": true },
    { "matricula": "5678-MNP", "modelo": "Renault Zoe", "bateria": 15, "km": 32100,
    "tarifaMinuto": 0.29, "disponible": false },
    { "matricula": "9012-BCD", "modelo": "Peugeot e-208", "bateria": 64, "km": 8900,
    "tarifaMinuto": 0.32, "disponible": true },
    { "matricula": "3456-FGH", "modelo": "Fiat 500e", "bateria": 91, "km": 5200,
    "tarifaMinuto": 0.28, "disponible": true },
    { "matricula": "7890-JKL", "modelo": "Opel Corsa-e", "bateria": 9, "km": 41000,
    "tarifaMinuto": 0.30, "disponible": false }

];

function auditarBaterias(listaVehiculos ) {
    let sumaBaterias = 0;
    let vehiculosMasKilometros = listaVehiculos[0];
    let recarga = 0;

    for ( let i = 0; i < listaVehiculos.length; i++) {

        let Vehiculo = listaVehiculos[i];

        sumabaterias += vehiculo.bateria;

        if (vehiculo.km > VehiculosMasKilometros.km) {
            vehiculosMasKilometros = vehiculo;
        }
        
        if (vehiculo.bateria < 20) {
            recarga++;
        }
    }
    return {
        porcentajeMedio: sumaBaterias / listaVehiculos.length,
        vehiculosMasKilometros: vehiculosMasKilometros,
        recarga: recarga,
    };
}

function generarEtiquetasTarifa(listaVehiculos) {

    return listaVehiculos
    .filter(vehiculo => vehiculo.disponible === true)
    .map(vehiculo =>
        `${vehiculo.modelo.toUpperCase()} -> ${(vehiculo.tarifaMinuto * 60).toFixed(2)} /hora`

    );

}

document.getElementById("btn-telematria").addEventListener("click", () => {
    let auditoria = auditarBaterias(flotaVehiculos);

    let etiquetas = generarEtiquetasTarifa(flotaVehiculos);

    console.log("Auditoria de las baterias: ");
    console.log(auditoria);

    console.log("Etiquetas de tarifas: ");
    console.table(etiquetas);

});