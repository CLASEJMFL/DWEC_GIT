// EJERCICIO 4 - ASINCRONÍA, FETCH Y CONCURRENCIA

// VARIABLE GLOBAL
let controlador = null;

// MAIN: BOTÓN SINCRONIZAR FLOTA
document.getElementById("btn-sincronizar")
    .addEventListener("click", function() {
        sincronizarFlota();
    });

// MAIN: BOTÓN CANCELAR SINCRONIZACIÓN
document.getElementById("btn-cancelar-sync")
    .addEventListener("click", function() {
        if (controlador !== null) {
            controlador.abort();
        } else {
            document.getElementById("visor-estado").textContent =
                "No hay ninguna sincronización activa";
        }
    });

// MAIN: BOTÓN COMPROBAR SENSORES
document.getElementById("btn-ping-sensores")
    .addEventListener("click", function() {
        comprobarSensores();
    });

// FUNCIONES AUXILIARES

async function sincronizarFlota() {
    controlador = new AbortController();

    const visor = document.getElementById("visor-estado");

    visor.textContent = "Sincronizando telemetría de flota...";

    try {
        const respuesta = await fetch("flota.json", {
            signal: controlador.signal
        });

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const datos = await respuesta.json();

        listaVehiculos = datos;

        renderizarFlota(listaVehiculos);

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

async function comprobarSensores() {
    console.log("Iniciando comprobación de sensores...");

    const promesas = [
        fetch("flota.json")
            .then(respuesta => {
                if (!respuesta.ok) {
                    throw new Error("Error HTTP: " + respuesta.status);
                }

                return respuesta.json();
            }),

        new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    subsistema: "Módulo GPS",
                    estado: "OK"
                });
            }, 600);
        }),

        new Promise((resolve, reject) => {
            setTimeout(() => {
                reject(new Error("Fallo en pasarela de pagos"));
            }, 300);
        })
    ];

    const resultados = await Promise.allSettled(promesas);

    console.log("===== RESULTADO DE SENSORES =====");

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
                    "Pasarela de pagos: " + resultado.reason.message
                );
            } else {
                console.error(
                    "Fetch de flota: " + resultado.reason.message
                );
            }
        }
    });
}