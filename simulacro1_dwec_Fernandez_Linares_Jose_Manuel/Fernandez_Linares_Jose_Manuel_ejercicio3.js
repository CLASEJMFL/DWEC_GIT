
// ==========================================
// EJERCICIO 3: ALMACENAMIENTO WEB
// ==========================================

// ------------------------------------------
// 1. OBJETO ALMACENFLOTA
// ------------------------------------------

const AlmacenFlota = {

    // GUARDAR DATOS
    guardar: function (clave, valor) {

        try {

            let datos = JSON.stringify(valor);

            localStorage.setItem(clave, datos);

            console.log("Datos guardados correctamente");

        } catch (error) {

            console.error("Error al guardar:", error);

        }

    },


    // OBTENER DATOS
    obtener: function (clave) {

        try {

            let datos = localStorage.getItem(clave);

            if (datos === null) {
                return null;
            }

            return JSON.parse(datos);

        } catch (error) {

            console.error("Error al leer los datos:", error);

            return null;

        }

    }

};


// ------------------------------------------
// 2. RECUPERAR DATOS AL CARGAR LA PÁGINA
// ------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    let datosGuardados = AlmacenFlota.obtener("dwec_flota_ev");

    if (Array.isArray(datosGuardados)) {

        listaVehiculos = datosGuardados;

        console.log("Flota recuperada desde localStorage");

    } else {

        console.log("No hay datos guardados previamente");

    }

    // Mostrar vehículos
    renderizarFlota(listaVehiculos);

});
