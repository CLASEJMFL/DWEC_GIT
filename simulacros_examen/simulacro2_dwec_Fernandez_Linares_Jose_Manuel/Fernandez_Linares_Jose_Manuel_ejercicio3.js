// EJERCICIO 3 - ALMACENAMIENTO WEB

// MAIN: recuperar los tickets al cargar la página
document.addEventListener("DOMContentLoaded", function() {

    const ticketsGuardados = MemoriaLocal.get("helpdesk_cola");

    if (Array.isArray(ticketsGuardados)) {
        dibujarCola(ticketsGuardados);
        console.log("Tickets recuperados correctamente.");
    } else {
        console.log("No hay tickets guardados en LocalStorage.");
    }

});

// FUNCIONES Y OBJETOS AUXILIARES

const MemoriaLocal = {

    // Guarda un valor en LocalStorage convertido a JSON.
    set: function(clave, valor) {
        try {
            const datosJSON = JSON.stringify(valor);
            localStorage.setItem(clave, datosJSON);

        } catch (error) {
            console.error(
                "Error al guardar en LocalStorage:",
                error.message
            );
        }
    },

    // Recupera un valor de LocalStorage y lo convierte a objeto.
    get: function(clave) {
        try {
            const datos = localStorage.getItem(clave);

            if (datos === null) {
                return null;
            }

            return JSON.parse(datos);

        } catch (error) {
            console.error(
                "Error al recuperar los datos:",
                error.message
            );

            return null;
        }
    }

};