/*
 * GUÍA DEL EJERCICIO 4 — FETCH, ASYNC/AWAIT Y PROMESAS
 *
 * flota.json es un archivo de datos estático situado en la misma carpeta
 * que index.html. fetch("flota.json") solicita ese recurso por una ruta
 * relativa; response.json() convierte el cuerpo JSON en un array JS.
 *
 * La descarga sustituye el contenido de listaVehiculos, vuelve a dibujar
 * las tarjetas y guarda la copia recibida en localStorage. AbortController
 * permite cancelar la petición mediante la propiedad signal.
 *
 * comprobarSensores() demuestra concurrencia con Promise.allSettled():
 * lanza tres tareas en paralelo y espera a que TODAS terminen, tanto si
 * se resuelven como si se rechazan. Así se puede informar de cada resultado
 * sin que el fallo de una tarea oculte las demás.
 */


// ==========================================
// EJERCICIO 4: ASINCRONÍA, FETCH Y CONCURRENCIA
// ==========================================

// Controlador global para cancelar la descarga
let controlador = null;


// ------------------------------------------
// 1. SINCRONIZAR FLOTA CON FETCH
// ------------------------------------------

async function sincronizarFlota() {

    controlador = new AbortController();

    let visor = document.getElementById("visor-estado");

    visor.textContent = "Sincronizando telemetría de flota...";

    try {

        // Solicitar archivo JSON
        let respuesta = await fetch("flota.json", {

            signal: controlador.signal

        });

        // Comprobar estado HTTP
        if (!respuesta.ok) {

            throw new Error("Error HTTP: " + respuesta.status);

        }

        // Convertir respuesta a JSON
        let datos = await respuesta.json();

        // Actualizar array compartido
        listaVehiculos = datos;

        // Renderizar tarjetas
        renderizarFlota(listaVehiculos);

        // Guardar datos
        AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos);

        visor.textContent = "";

        console.log("Flota sincronizada correctamente");

    } catch (error) {

        if (error.name === "AbortError") {

            visor.textContent = "Sincronización cancelada por el usuario";

            console.log("Descarga cancelada");

        } else {

            visor.textContent = "Error al sincronizar: " + error.message;

            console.error(error);

        }

    } finally {

        controlador = null;

    }

}


// ------------------------------------------
// 2. BOTÓN DESCARGAR FLOTA
// ------------------------------------------

document.getElementById("btn-sincronizar")
    .addEventListener("click", function () {

        sincronizarFlota();

    });


// ------------------------------------------
// 3. ABORT CONTROLLER
// ------------------------------------------

document.getElementById("btn-cancelar-sync")
    .addEventListener("click", function () {

        if (controlador !== null) {

            controlador.abort();

        } else {

            document.getElementById("visor-estado")
                .textContent = "No hay ninguna sincronización activa";

        }

    });


// ------------------------------------------
// 4. PROMISE.ALLSETTLED
// ------------------------------------------

async function comprobarSensores() {

    console.log("Iniciando comprobación de sensores...");

    let promesas = [

        // PROMESA 1: FETCH
        fetch("flota.json")
            .then(respuesta => {

                if (!respuesta.ok) {

                    throw new Error("Error HTTP: " + respuesta.status);

                }

                return respuesta.json();

            }),

        // PROMESA 2: GPS
        new Promise((resolve) => {

            setTimeout(() => {

                resolve({

                    subsistema: "Módulo GPS",

                    estado: "OK"

                });

            }, 600);

        }),

        // PROMESA 3: PASARELA DE PAGOS
        new Promise((resolve, reject) => {

            setTimeout(() => {

                reject(new Error("Fallo en pasarela de pagos"));

            }, 300);

        })

    ];


    // Ejecutar las tres promesas en paralelo
    let resultados = await Promise.allSettled(promesas);


    console.log("===== RESULTADO DE SENSORES =====");


    // Recorrer resultados
    resultados.forEach((resultado, indice) => {

        if (resultado.status === "fulfilled") {

            if (indice === 0) {

                console.log("Flota JSON: respuesta correcta");

                console.table(resultado.value);

            } else {

                console.log(
                    resultado.value.subsistema + ": " +
                    resultado.value.estado
                );

            }

        } else {

            if (indice === 2) {

                console.error(
                    "Pasarela de pagos: " +
                    resultado.reason.message
                );

            } else {

                console.error(
                    "Fetch de flota: " +
                    resultado.reason.message
                );

            }

        }

    });

}


// ------------------------------------------
// 5. BOTÓN TEST RÁPIDO SENSORES
// ------------------------------------------

document.getElementById("btn-ping-sensores")
    .addEventListener("click", function () {

        comprobarSensores();

    });