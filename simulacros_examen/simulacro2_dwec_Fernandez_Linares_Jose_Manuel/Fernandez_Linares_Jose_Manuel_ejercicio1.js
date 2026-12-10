// EJERCICIO 1 - ALGORITMIA Y ARRAYS

// MAIN: evento del botón de métricas
const botonMetricas = document.getElementById("btn-metricas");

botonMetricas.addEventListener("click", async function() {
    try {
        const respuesta = await fetch("tickets.json");

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const datosTickets = await respuesta.json();

        const resultadoRendimiento = analizarRendimiento(datosTickets);
        const tecnicosActivos = formatearTecnicosActivos(datosTickets);

        console.log("===== MÉTRICAS DE RENDIMIENTO =====");
        console.table(resultadoRendimiento);

        console.log("===== TÉCNICOS ACTIVOS =====");
        console.table(tecnicosActivos);

    } catch (error) {
        console.error("Error al calcular las métricas:", error.message);
    }
});


// FUNCIONES AUXILIARES

function analizarRendimiento(arrayTickets) {
    let totalMinutos = 0;
    let ticketMayorCoste = null;
    let mayorCoste = 0;
    let ticketsSinResolver = 0;

    // Se utiliza un for clásico porque lo exige el enunciado.
    for (let i = 0; i < arrayTickets.length; i++) {
        const ticket = arrayTickets[i];

        totalMinutos += ticket.minutosResolucion;

        const coste = (ticket.minutosResolucion / 60) * ticket.costeHora;

        if (ticketMayorCoste === null || coste > mayorCoste) {
            mayorCoste = coste;
            ticketMayorCoste = ticket;
        }

        if (ticket.resuelto === false) {
            ticketsSinResolver++;
        }
    }

    return {
        totalMinutos: totalMinutos,
        ticketMayorCoste: ticketMayorCoste,
        ticketsSinResolver: ticketsSinResolver
    };
}


function formatearTecnicosActivos(arrayTickets) {
    return arrayTickets
        .filter(ticket => ticket.resuelto === false)
        .map(ticket => {
            const tecnico = ticket.tecnico.trim().toUpperCase();
            const horas = (ticket.minutosResolucion / 60).toFixed(2);

            return `[${ticket.prioridad.toUpperCase()}] ${tecnico} - ${horas}h`;
        });
}