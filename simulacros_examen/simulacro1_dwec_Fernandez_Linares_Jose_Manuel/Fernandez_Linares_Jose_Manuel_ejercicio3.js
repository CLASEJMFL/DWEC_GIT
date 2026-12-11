// EJERCICIO 3 - ALMACENAMIENTO WEB

// OBJETO DE ALMACENAMIENTO
const AlmacenFlota = {

    guardar: function(clave, valor) {
        try {
            const datos = JSON.stringify(valor);

            localStorage.setItem(clave, datos);

            console.log("Datos guardados correctamente");

        } catch (error) {
            console.error("Error al guardar:", error);
        }
    },

    obtener: function(clave) {
        try {
            const datos = localStorage.getItem(clave);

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

// MAIN: RECUPERAR DATOS AL CARGAR LA PÁGINA
document.addEventListener("DOMContentLoaded", function() {
    const datosGuardados = AlmacenFlota.guardar("dwec_flota_ev");

    if (Array.isArray(datosGuardados)) {
        listaVehiculos = datosGuardados;

        console.log("Flota recuperada desde localStorage");
    } else {
        console.log("No hay datos guardados previamente");
    }

    renderizarFlota(listaVehiculos);
});