/*
 * GUÍA DEL EJERCICIO 4 — FETCH, CANCELACIÓN Y PROMISE.ANY
 *
 * cargarTickets() solicita tickets.json, comprueba el estado HTTP,
 * convierte la respuesta con response.json(), llama a dibujarCola() y
 * persiste los datos mediante MemoriaLocal.set(). La ruta es relativa
 * al documento HTML, por lo que ambos archivos deben servirse desde la
 * misma carpeta del simulacro.
 *
 * AbortController conecta su signal a fetch(): al pulsar Abortar se llama
 * a abort() y la promesa de fetch se rechaza con AbortError.
 *
 * Promise.any() se usa en la demostración de servidores: devuelve el
 * primer resultado satisfactorio, ignorando rechazos individuales. Solo
 * lanza AggregateError si todas las promesas se rechazan.
 */


// ======================================================
// EJERCICIO 4 - ASINCRONÍA, FETCH Y CONCURRENCIA
// Archivo: Fernandez_Linares_Jose_Manuel_ejercicio4.js
// ======================================================


// ------------------------------------------------------
// 1. CREAR ABORTCONTROLLER
// ------------------------------------------------------

// AbortController permite cancelar una petición Fetch.
//
// Creamos una variable global para guardar el controlador
// de la petición que esté en curso.
//
// Inicialmente vale null porque no hay ninguna petición.

let controlador = null;


// ------------------------------------------------------
// 2. SELECCIONAR ELEMENTOS DEL DOM
// ------------------------------------------------------

// Botón que carga el archivo JSON.
const btnCargarTickets =
    document.getElementById("btn-cargar-tickets");


// Botón que cancela la petición.
const btnAbortarTickets =
    document.getElementById("btn-abortar-tickets");


// Botón que busca el servidor más rápido.
const btnServidorRapido =
    document.getElementById("btn-servidor-rapido");


// Elemento donde mostraremos los mensajes de red.
const logRed =
    document.getElementById("log-red");


// ------------------------------------------------------
// 3. FUNCIÓN ASÍNCRONA cargarTickets()
// ------------------------------------------------------

// async indica que la función trabaja con operaciones
// asíncronas.
//
// await permite esperar a que una promesa termine
// sin bloquear el resto de la página.
//
// Esta función realiza los siguientes pasos:
// 1. Crea un AbortController.
// 2. Solicita tickets.json mediante fetch().
// 3. Comprueba la respuesta HTTP.
// 4. Convierte la respuesta a JSON.
// 5. Dibuja los tickets.
// 6. Guarda los datos en LocalStorage.

async function cargarTickets() {


    // Creamos un nuevo controlador para esta petición.
    controlador = new AbortController();


    try {


        // --------------------------------------------------
        // MOSTRAR MENSAJE DE CARGA
        // --------------------------------------------------

        // Indicamos al usuario que la descarga está en curso.
        logRed.textContent = "Descargando tickets...";


        // --------------------------------------------------
        // REALIZAR PETICIÓN FETCH
        // --------------------------------------------------

        // fetch() solicita el archivo tickets.json.
        //
        // signal conecta la petición con AbortController.
        // Así podremos cancelarla posteriormente.

        const respuesta = await fetch("tickets.json", {

            signal: controlador.signal

        });


        // --------------------------------------------------
        // COMPROBAR RESPUESTA HTTP
        // --------------------------------------------------

        // respuesta.ok devuelve true si el estado HTTP
        // está dentro del rango 200-299.
        //
        // Si la respuesta no es correcta, lanzamos un error.

        if (!respuesta.ok) {

            throw new Error("Error HTTP: " + respuesta.status);

        }


        // --------------------------------------------------
        // CONVERTIR RESPUESTA A JSON
        // --------------------------------------------------

        // response.json() también devuelve una promesa.
        // await espera a que se conviertan los datos.

        const datosTickets = await respuesta.json();


        // --------------------------------------------------
        // DIBUJAR TICKETS
        // --------------------------------------------------

        // Llamamos a la función del ejercicio 2.
        // Esta función mostrará los tickets en la lista.

        dibujarCola(datosTickets);


        // --------------------------------------------------
        // GUARDAR EN LOCALSTORAGE
        // --------------------------------------------------

        // Guardamos los tickets descargados.
        // Así estarán disponibles después de recargar la web.

        MemoriaLocal.set("helpdesk_cola", datosTickets);


        // --------------------------------------------------
        // MOSTRAR MENSAJE DE ÉXITO
        // --------------------------------------------------

        logRed.textContent = "Tickets cargados correctamente.";


    } catch (error) {


        // --------------------------------------------------
        // CONTROLAR CANCELACIÓN
        // --------------------------------------------------

        // Si el usuario cancela la petición,
        // Fetch lanza un error cuyo nombre es AbortError.

        if (error.name === "AbortError") {

            logRed.textContent = "Petición cancelada por el usuario.";


        } else {


            // Si se produce otro error, lo mostramos.
            // Por ejemplo, un error HTTP o de conexión.

            logRed.textContent =
                "Error al cargar los tickets: " + error.message;

            console.error(error);

        }


    } finally {


        // finally se ejecuta tanto si la petición termina
        // correctamente como si se produce un error.
        //
        // Dejamos el controlador a null porque ya no hay
        // una petición activa que podamos cancelar.

        controlador = null;

    }

}


// ------------------------------------------------------
// 4. EVENTO DEL BOTÓN CARGAR JSON
// ------------------------------------------------------

// Cuando el usuario pulsa el botón,
// ejecutamos la función asíncrona cargarTickets().

btnCargarTickets.addEventListener("click", function() {

    cargarTickets();

});


// ------------------------------------------------------
// 5. CANCELACIÓN CON ABORTCONTROLLER
// ------------------------------------------------------

// Escuchamos el evento click del botón de cancelar.

btnAbortarTickets.addEventListener("click", function() {


    // Comprobamos si existe un controlador.
    // Si no es null, significa que hay una petición
    // que podemos intentar cancelar.

    if (controlador !== null) {


        // abort() cancela la petición Fetch asociada.
        controlador.abort();


        // Mostramos un mensaje mientras se procesa
        // la cancelación.
        //
        // El mensaje definitivo aparecerá en el catch
        // cuando se capture el AbortError.

        logRed.textContent = "Cancelando petición...";


    } else {


        // Si no hay ninguna petición activa,
        // informamos al usuario.

        logRed.textContent = "No hay ninguna petición en curso.";

    }

});


// ------------------------------------------------------
// 6. PROMISE.ANY() - SERVIDOR MÁS RÁPIDO
// ------------------------------------------------------

// Promise.any() recibe un array de promesas.
//
// Devuelve el resultado de la PRIMERA promesa que
// se resuelva correctamente.
//
// No importa que otras promesas hayan sido rechazadas.
//
// En este ejercicio simulamos tres servidores:
//
// EUROPA:
// Rechaza inmediatamente.
//
// AMÉRICA:
// Resuelve después de 900 milisegundos.
//
// ASIA:
// Resuelve después de 400 milisegundos.
//
// Por tanto, el resultado esperado será el servidor Asia.


// Escuchamos el click del botón de servidor rápido.

btnServidorRapido.addEventListener("click", async function() {


    // Mostramos un mensaje mientras esperamos.
    logRed.textContent = "Conectando con los servidores...";


    try {


        // --------------------------------------------------
        // EJECUTAR PROMISE.ANY()
        // --------------------------------------------------

        const resultado = await Promise.any([


            // ----------------------------------------------
            // NODO EUROPA
            // ----------------------------------------------

            // Esta promesa se rechaza inmediatamente.
            // reject() indica que la promesa ha fallado.

            Promise.reject(
                new Error("Nodo Europa caído")
            ),


            // ----------------------------------------------
            // NODO AMÉRICA
            // ----------------------------------------------

            // Creamos una promesa que utiliza setTimeout().
            // Después de 900 milisegundos se resuelve.

            new Promise((resolve) => {

                setTimeout(function() {

                    resolve("Conectado a Nodo América (900ms)");

                }, 900);

            }),


            // ----------------------------------------------
            // NODO ASIA
            // ----------------------------------------------

            // Creamos otra promesa.
            // Esta se resuelve después de 400 milisegundos.

            new Promise((resolve) => {

                setTimeout(function() {

                    resolve("Conectado a Nodo Asia (400ms)");

                }, 400);

            })


        ]);


        // --------------------------------------------------
        // MOSTRAR EL PRIMER SERVIDOR DISPONIBLE
        // --------------------------------------------------

        // Promise.any() devuelve el primer resultado correcto.
        //
        // Como Asia tarda 400ms y América 900ms,
        // el resultado será el servidor Asia.

        logRed.textContent = resultado;


    } catch (error) {


        // --------------------------------------------------
        // CONTROLAR FALLO TOTAL
        // --------------------------------------------------

        // AggregateError se produce cuando TODAS las
        // promesas de Promise.any() son rechazadas.

        if (error instanceof AggregateError) {

            logRed.textContent =
                "Error: todos los servidores están caídos.";


            // Mostramos los errores individuales en consola.
            console.error(error.errors);


        } else {


            // Controlamos cualquier otro error.
            logRed.textContent =
                "Error de conexión: " + error.message;

        }

    }

});