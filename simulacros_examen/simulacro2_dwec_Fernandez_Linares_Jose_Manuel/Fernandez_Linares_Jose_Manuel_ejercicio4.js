let controlador = null;

// Elementos del DOM
const btnCargarTickets = document.getElementById("btn-cargar-tickets");
const btnAbortarTickets = document.getElementById("btn-abortar-tickets");
const btnServidorRapido = document.getElementById("btn-servidor-rapido");
const logRed = document.getElementById("log-red");

// MAIN: eventos principales
btnCargarTickets.addEventListener("click", () => {
    cargarTickets();
});

btnAbortarTickets.addEventListener("click", () => {
    if (controlador !== null) {
        controlador.abort();
        logRed.textContent = "Cancelando petición...";
    } else {
        logRed.textContent = "No hay ninguna petición en curso.";
    }
});

btnServidorRapido.addEventListener("click", () => {
    buscarServidorRapido();
});

// FUNCIONES AUXILIARES

async function cargarTickets() {
    controlador = new AbortController();

    try {
        logRed.textContent = "Cargando tickets...";

        const respuesta = await fetch("tickets.json", {
            signal: controlador.signal
        });

        if (!respuesta.ok) {
            throw new Error("Error al cargar los tickets");
        }

        const datosTickets = await respuesta.json();

        dibujarCola(datosTickets);
        MemoriaLocal.set("helpdesk_cola", datosTickets);

        logRed.textContent = "Tickets cargados correctamente.";
    } catch (error) {
        if (error.name === "AbortError") {
            logRed.textContent = "Petición cancelada.";
        } else {
            logRed.textContent = "Error: " + error.message;
        }
    } finally {
        controlador = null;
    }
}

async function buscarServidorRapido() {
    try {
        logRed.textContent = "Conectando con los servidores...";

        const servidor = await Promise.any([
            Promise.reject(new Error("Nodo Europa caído")),

            new Promise((resolve) => {
                setTimeout(() => {
                    resolve("Conectado a Nodo América (900ms)");
                }, 900);
            }),

            new Promise((resolve) => {
                setTimeout(() => {
                    resolve("Conectado a Nodo Asia (400ms)");
                }, 400);
            })
        ]);

        logRed.textContent = servidor;

    } catch (error) {
        if (error instanceof AggregateError) {
            logRed.textContent = "Todos los servidores están caídos.";
            console.error(error.errors);
        } else {
            logRed.textContent = "Error de conexión: " + error.message;
        }
    }
}