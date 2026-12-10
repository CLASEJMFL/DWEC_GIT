/*
 * GUÍA DEL EJERCICIO 3 — PERSISTENCIA CON localStorage
 *
 * MemoriaLocal abstrae las operaciones de almacenamiento:
 * set(clave, valor) convierte el valor a texto JSON y lo guarda;
 * get(clave) recupera ese texto y lo convierte de nuevo a datos JS.
 *
 * La clave "helpdesk_cola" se utiliza tanto aquí como en los ejercicios
 * 2 y 4. Al abrir la página, DOMContentLoaded permite esperar a que el
 * HTML esté disponible; si existe un array guardado, se pasa a
 * dibujarCola(), que reconstruye la lista visual.
 *
 * Esto es persistencia local del navegador: no es una base de datos remota
 * ni modifica el archivo tickets.json original.
 */


// ======================================================
// EJERCICIO 3 - ALMACENAMIENTO WEB
// Archivo: Fernandez_Linares_Jose_Manuel_ejercicio3.js
// ======================================================


// ------------------------------------------------------
// 1. OBJETO MemoriaLocal
// ------------------------------------------------------

// Creamos un objeto llamado MemoriaLocal.
//
// Tendrá dos métodos:
//
// set(clave, valor):
// Guarda información en LocalStorage.
//
// get(clave):
// Recupera información de LocalStorage.
//
// Utilizamos JSON.stringify() para convertir objetos
// JavaScript en cadenas JSON.
//
// Utilizamos JSON.parse() para convertir cadenas JSON
// nuevamente en objetos JavaScript.

const MemoriaLocal = {


    // --------------------------------------------------
    // MÉTODO SET
    // --------------------------------------------------

    set: function(clave, valor) {

        try {

            // Convertimos el valor a una cadena JSON.
            const datosJSON = JSON.stringify(valor);

            // Guardamos la cadena en LocalStorage.
            // setItem() recibe una clave y un valor.
            localStorage.setItem(clave, datosJSON);


        } catch (error) {

            // Si ocurre algún problema al guardar,
            // mostramos el error en la consola.
            console.error(
                "Error al guardar en LocalStorage:",
                error.message
            );

        }

    },


    // --------------------------------------------------
    // MÉTODO GET
    // --------------------------------------------------

    get: function(clave) {

        try {

            // Recuperamos los datos utilizando su clave.
            const datos = localStorage.getItem(clave);


            // Si la clave no existe, getItem() devuelve null.
            if (datos === null) {

                return null;

            }


            // Convertimos la cadena JSON en un objeto JavaScript.
            // Si el JSON está corrupto, JSON.parse() lanzará
            // una excepción que será capturada por catch.
            return JSON.parse(datos);


        } catch (error) {

            // Capturamos errores de lectura o JSON incorrecto.
            console.error(
                "Error al recuperar los datos:",
                error.message
            );

            // Devolvemos null para evitar que la aplicación
            // se detenga por culpa de unos datos corruptos.
            return null;

        }

    }

};


// ------------------------------------------------------
// 2. RECUPERAR LOS TICKETS AL CARGAR LA PÁGINA
// ------------------------------------------------------

// DOMContentLoaded se ejecuta cuando el HTML ya está
// completamente cargado y se puede manipular el DOM.
//
// De esta manera podemos recuperar los tickets guardados
// y mostrarlos automáticamente al entrar en la página.

document.addEventListener("DOMContentLoaded", function() {


    // Recuperamos los datos de LocalStorage.
    // Utilizamos la clave helpdesk_cola.
    const ticketsGuardados = MemoriaLocal.get("helpdesk_cola");


    // Comprobamos que los datos recuperados sean un array.
    //
    // Array.isArray() devuelve true si el valor es un array.

    if (Array.isArray(ticketsGuardados)) {


        // Si existen datos guardados correctamente,
        // llamamos a dibujarCola() del ejercicio 2.
        //
        // Esta función se encargará de pintar los tickets
        // dentro de la lista del HTML.

        dibujarCola(ticketsGuardados);


        console.log("Tickets recuperados correctamente.");

    } else {


        // Si no hay datos o están corruptos,
        // mostramos un mensaje en consola.

        console.log("No hay tickets guardados en LocalStorage.");

    }

});