// EJERCICIO 2 - DOM, EVENTOS Y REGEX

// DATOS Y ELEMENTOS DEL DOM

let tickets = [];

const VALIDACIONES = {
    codigo: /^INC-\d{3}$/,
    ip: /^(\d{1,3}\.){3}\d{1,3}$/,
    hora: /^([01]\d|2[0-3]):[0-5]\d$/
};

const formulario = document.getElementById("form-ticket");
const inputCodigo = document.getElementById("txt-codigo");
const inputIP = document.getElementById("txt-ip");
const inputHora = document.getElementById("txt-hora");
const erroresForm = document.getElementById("errores-form");
const listaTickets = document.getElementById("lista-tickets");
const costePendiente = document.getElementById("coste-pendiente");


// MAIN: EVENTOS PRINCIPALES

// Validar los datos al enviar el formulario.
formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const errores = [];
    const codigo = inputCodigo.value.trim();
    const ip = inputIP.value.trim();
    const hora = inputHora.value.trim();

    // Validar código de incidencia.
    if (!VALIDACIONES.codigo.test(codigo)) {
        errores.push("El código debe tener el formato INC-000.");
        inputCodigo.classList.add("err-border");
        inputCodigo.classList.remove("ok-border");
    } else {
        inputCodigo.classList.add("ok-border");
        inputCodigo.classList.remove("err-border");
    }

    // Validar dirección IP.
    if (!VALIDACIONES.ip.test(ip)) {
        errores.push("La IP debe tener cuatro bloques separados por puntos.");
        inputIP.classList.add("err-border");
        inputIP.classList.remove("ok-border");
    } else {
        const bloquesIP = ip.split(".");

        const ipCorrecta = bloquesIP.every(bloque => {
            const numero = Number(bloque);
            return numero >= 0 && numero <= 255 && bloque !== "";
        });

        if (!ipCorrecta) {
            errores.push("Cada bloque de la IP debe estar entre 0 y 255.");
            inputIP.classList.add("err-border");
            inputIP.classList.remove("ok-border");
        } else {
            inputIP.classList.add("ok-border");
            inputIP.classList.remove("err-border");
        }
    }

    // Validar hora en formato de 24 horas.
    if (!VALIDACIONES.hora.test(hora)) {
        errores.push("La hora debe tener formato válido HH:MM.");
        inputHora.classList.add("err-border");
        inputHora.classList.remove("ok-border");
    } else {
        inputHora.classList.add("ok-border");
        inputHora.classList.remove("err-border");
    }

    // Mostrar los errores o el mensaje de validación.
    if (errores.length > 0) {
        erroresForm.textContent = errores.join(" ");
    } else {
        erroresForm.textContent = "Formulario validado correctamente.";
    }
});


// Delegación de eventos para cerrar tickets.
listaTickets.addEventListener("click", function(e) {
    const boton = e.target.closest(".btn-cerrar");

    if (!boton || !listaTickets.contains(boton)) {
        return;
    }

    const codigo = boton.dataset.cod;
    const ticket = tickets.find(t => t.codigo === codigo);

    if (ticket && !ticket.resuelto) {
        ticket.resuelto = true;

        const li = boton.closest("li");
        li.classList.add("ticket-cerrado");
        boton.disabled = true;

        actualizarCostePendiente();

        // Guardar los cambios en LocalStorage.
        MemoriaLocal.set("helpdesk_cola", tickets);

        // Guardar la hora de la última acción en SessionStorage.
        sessionStorage.setItem(
            "ultimaAccion",
            new Date().toLocaleTimeString()
        );
    }
});


// FUNCIONES AUXILIARES

function dibujarCola(arrayTickets) {
    tickets = arrayTickets;

    const fragmento = document.createDocumentFragment();

    arrayTickets.forEach(ticket => {
        const li = document.createElement("li");
        li.classList.add("prio-" + ticket.prioridad);

        if (ticket.resuelto === true) {
            li.classList.add("ticket-cerrado");
        }

        const texto = document.createElement("span");

        texto.textContent =
            ticket.codigo + " - " +
            ticket.tecnico.trim() + " - " +
            ticket.prioridad;

        li.appendChild(texto);

        const boton = document.createElement("button");
        boton.textContent = "Cerrar";
        boton.classList.add("btn-cerrar");
        boton.dataset.cod = ticket.codigo;

        if (ticket.resuelto === true) {
            boton.disabled = true;
        }

        li.appendChild(boton);
        fragmento.appendChild(li);
    });

    // Sustituir la lista anterior por los tickets nuevos.
    listaTickets.replaceChildren(fragmento);

    actualizarCostePendiente();
}


function actualizarCostePendiente() {
    const total = tickets.reduce((acumulador, ticket) => {
        if (!ticket.resuelto) {
            return acumulador +
                (ticket.minutosResolucion / 60) * ticket.costeHora;
        }

        return acumulador;
    }, 0);

    costePendiente.textContent = total.toFixed(2);
}