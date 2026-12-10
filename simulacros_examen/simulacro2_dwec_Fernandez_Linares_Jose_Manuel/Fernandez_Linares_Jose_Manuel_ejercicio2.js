/*
 * GUÍA DEL EJERCICIO 2 — VALIDACIÓN Y REPRESENTACIÓN EN EL DOM
 *
 * El array global tickets mantiene los objetos que se están mostrando.
 * El formulario valida código, dirección IP y hora; esta validación no
 * descarga el JSON, solo comprueba los valores que introduce el usuario.
 *
 * dibujarCola(arrayTickets) recibe los datos (por ejemplo, los recuperados
 * desde localStorage en ejercicio3 o descargados por ejercicio4), actualiza
 * el array tickets y crea un <li> por incidencia.
 *
 * El coste pendiente se calcula con reduce(), sumando únicamente los
 * tickets no resueltos. La delegación de eventos escucha los clicks en
 * toda la lista y localiza el botón con closest(); data-cod permite saber
 * qué incidencia debe cerrarse sin crear un listener por cada botón.
 */


// ======================================================
// EJERCICIO 2 - DOM, EVENTOS Y REGEX
// Archivo: Fernandez_Linares_Jose_Manuel_ejercicio2.js
// ======================================================


// ------------------------------------------------------
// 1. ARRAY DE TICKETS
// ------------------------------------------------------

// Aquí guardaremos los tickets que se mostrarán en pantalla.
// Este array será utilizado por las funciones de este ejercicio.

let tickets = [];


// ------------------------------------------------------
// 2. EXPRESIONES REGULARES
// ------------------------------------------------------

// Creamos un objeto con las tres expresiones regulares.
//
// codigo:
// INC- seguido de exactamente tres números.
//
// ip:
// Cuatro bloques numéricos separados por puntos.
//
// hora:
// Hora válida en formato de 24 horas, desde 00:00 hasta 23:59.

const VALIDACIONES = {

    codigo: /^INC-\d{3}$/,

    ip: /^(\d{1,3}\.){3}\d{1,3}$/,

    hora: /^([01]\d|2[0-3]):[0-5]\d$/

};


// ------------------------------------------------------
// 3. SELECCIONAR ELEMENTOS DEL DOM
// ------------------------------------------------------

// Seleccionamos el formulario.
const formulario = document.getElementById("form-ticket");

// Seleccionamos los tres inputs.
const inputCodigo = document.getElementById("txt-codigo");

const inputIP = document.getElementById("txt-ip");

const inputHora = document.getElementById("txt-hora");

// Seleccionamos el contenedor donde aparecerán los errores.
const erroresForm = document.getElementById("errores-form");

// Seleccionamos la lista donde dibujaremos los tickets.
const listaTickets = document.getElementById("lista-tickets");

// Seleccionamos el elemento que muestra el coste pendiente.
const costePendiente = document.getElementById("coste-pendiente");


// ------------------------------------------------------
// 4. VALIDACIÓN DEL FORMULARIO
// ------------------------------------------------------

// Escuchamos el evento submit del formulario.
formulario.addEventListener("submit", function(e) {

    // Evitamos que el formulario se envíe y recargue la página.
    e.preventDefault();


    // Array donde guardaremos los mensajes de error.
    const errores = [];


    // Obtenemos los valores de los inputs.
    // trim() elimina los espacios del principio y del final.

    const codigo = inputCodigo.value.trim();

    const ip = inputIP.value.trim();

    const hora = inputHora.value.trim();


    // --------------------------------------------------
    // VALIDAR CÓDIGO
    // --------------------------------------------------

    // test() comprueba si el valor cumple la expresión regular.

    if (!VALIDACIONES.codigo.test(codigo)) {

        // Si no cumple el formato, añadimos un error.
        errores.push("El código debe tener el formato INC-000.");

        // Añadimos la clase que marca el input como incorrecto.
        inputCodigo.classList.add("err-border");

        // Eliminamos la clase de correcto.
        inputCodigo.classList.remove("ok-border");

    } else {

        // Si es correcto, añadimos la clase verde.
        inputCodigo.classList.add("ok-border");

        // Quitamos la clase roja.
        inputCodigo.classList.remove("err-border");

    }


    // --------------------------------------------------
    // VALIDAR DIRECCIÓN IP
    // --------------------------------------------------

    // Primero comprobamos que tenga cuatro bloques numéricos
    // separados por puntos.

    if (!VALIDACIONES.ip.test(ip)) {

        errores.push("La IP debe tener cuatro bloques separados por puntos.");

        inputIP.classList.add("err-border");

        inputIP.classList.remove("ok-border");

    } else {

        // La expresión regular del banco permite números
        // superiores a 255.
        //
        // Por eso realizamos una segunda comprobación.

        // Separamos la IP por los puntos.
        const bloquesIP = ip.split(".");

        // every() comprueba que TODOS los bloques sean válidos.
        const ipCorrecta = bloquesIP.every(bloque => {

            const numero = Number(bloque);

            return numero >= 0 &&
                   numero <= 255 &&
                   bloque !== "";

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


    // --------------------------------------------------
    // VALIDAR HORA
    // --------------------------------------------------

    // Comprobamos que tenga formato HH:MM y que sea
    // una hora válida del sistema de 24 horas.

    if (!VALIDACIONES.hora.test(hora)) {

        errores.push("La hora debe tener formato válido HH:MM.");

        inputHora.classList.add("err-border");

        inputHora.classList.remove("ok-border");

    } else {

        inputHora.classList.add("ok-border");

        inputHora.classList.remove("err-border");

    }


    // --------------------------------------------------
    // MOSTRAR RESULTADOS DE LA VALIDACIÓN
    // --------------------------------------------------

    if (errores.length > 0) {

        // join() convierte el array de errores en un texto.
        // Cada mensaje aparecerá separado por un espacio.
        erroresForm.textContent = errores.join(" ");

    } else {

        // Si no hay errores, mostramos un mensaje correcto.
        erroresForm.textContent = "Formulario validado correctamente.";

    }

});


// ------------------------------------------------------
// 5. FUNCIÓN dibujarCola(arrayTickets)
// ------------------------------------------------------

// Esta función recibe un array de tickets y los muestra
// dentro del elemento <ul id="lista-tickets">.
//
// Utilizamos DocumentFragment para crear todos los elementos
// primero en memoria y después añadirlos al DOM de una vez.
//
// Así evitamos modificar el DOM continuamente.

function dibujarCola(arrayTickets) {

    // Actualizamos el array global con los tickets recibidos.
    tickets = arrayTickets;


    // Creamos un fragmento de documento.
    const fragmento = document.createDocumentFragment();


    // Recorremos todos los tickets.
    arrayTickets.forEach(ticket => {


        // Creamos un elemento <li> para cada ticket.
        const li = document.createElement("li");


        // Añadimos la clase correspondiente a su prioridad.
        //
        // Ejemplo:
        // Si prioridad = critica, añadimos prio-critica.

        li.classList.add("prio-" + ticket.prioridad);


        // Si el ticket está resuelto, añadimos la clase
        // ticket-cerrado para mostrarlo tachado.

        if (ticket.resuelto === true) {

            li.classList.add("ticket-cerrado");

        }


        // Creamos un <span> para mostrar la información.
        const texto = document.createElement("span");


        // textContent introduce texto de forma segura.
        texto.textContent =
            ticket.codigo + " - " +
            ticket.tecnico.trim() + " - " +
            ticket.prioridad;


        // Introducimos el span dentro del li.
        li.appendChild(texto);


        // --------------------------------------------------
        // CREAR BOTÓN CERRAR
        // --------------------------------------------------

        // Creamos el botón para cerrar cada incidencia.
        const boton = document.createElement("button");

        // Texto visible del botón.
        boton.textContent = "Cerrar";

        // Añadimos la clase que utilizaremos en la delegación.
        boton.classList.add("btn-cerrar");

        // Guardamos el código del ticket en un atributo data.
        // Después podremos recuperarlo mediante dataset.cod.
        boton.dataset.cod = ticket.codigo;


        // Si el ticket ya está resuelto, desactivamos el botón.
        if (ticket.resuelto === true) {

            boton.disabled = true;

        }


        // Introducimos el botón dentro del li.
        li.appendChild(boton);


        // Añadimos el li al fragmento.
        fragmento.appendChild(li);

    });


    // --------------------------------------------------
    // INSERTAR TODOS LOS ELEMENTOS EN EL DOM
    // --------------------------------------------------

    // replaceChildren elimina los elementos anteriores
    // y coloca el fragmento completo en una sola operación.
    listaTickets.replaceChildren(fragmento);


    // Actualizamos el coste pendiente.
    actualizarCostePendiente();

}


// ------------------------------------------------------
// 6. FUNCIÓN actualizarCostePendiente()
// ------------------------------------------------------

// Calcula el coste económico de todos los tickets
// que todavía no están resueltos.
//
// El enunciado exige utilizar reduce().

function actualizarCostePendiente() {

    // reduce() recorre el array y acumula los costes.
    const total = tickets.reduce((acumulador, ticket) => {

        // Solo sumamos los tickets que siguen abiertos.
        if (!ticket.resuelto) {

            // Calculamos el coste y lo añadimos al acumulador.
            return acumulador +
                (ticket.minutosResolucion / 60) * ticket.costeHora;

        }

        // Si está resuelto, devolvemos el acumulador sin cambios.
        return acumulador;

    }, 0);


    // Mostramos el resultado con dos decimales.
    costePendiente.textContent = total.toFixed(2);

}


// ------------------------------------------------------
// 7. DELEGACIÓN DE EVENTOS
// ------------------------------------------------------

// En lugar de añadir un evento a cada botón,
// añadimos UN SOLO evento click a la lista completa.
//
// Cuando se pulsa un botón, utilizamos closest()
// para localizar el botón con la clase btn-cerrar.

listaTickets.addEventListener("click", function(e) {


    // Buscamos el botón pulsado o su elemento padre
    // que tenga la clase btn-cerrar.
    const boton = e.target.closest(".btn-cerrar");


    // Si no se ha pulsado un botón cerrar, salimos.
    // También comprobamos que pertenezca a nuestra lista.

    if (!boton || !listaTickets.contains(boton)) {

        return;

    }


    // Recuperamos el código almacenado en data-cod.
    const codigo = boton.dataset.cod;


    // Buscamos en el array el ticket que tenga ese código.
    const ticket = tickets.find(t => t.codigo === codigo);


    // Comprobamos que exista y que todavía esté abierto.
    if (ticket && !ticket.resuelto) {


        // --------------------------------------------------
        // MARCAR TICKET COMO RESUELTO
        // --------------------------------------------------

        // Cambiamos la propiedad resuelto a true.
        ticket.resuelto = true;


        // Recuperamos el elemento <li> del botón pulsado.
        const li = boton.closest("li");


        // Añadimos la clase que tacha el ticket.
        li.classList.add("ticket-cerrado");


        // Desactivamos el botón para impedir otro cierre.
        boton.disabled = true;


        // --------------------------------------------------
        // ACTUALIZAR COSTE PENDIENTE
        // --------------------------------------------------

        // Recalculamos el coste utilizando reduce().
        actualizarCostePendiente();


        // --------------------------------------------------
        // GUARDAR EN LOCALSTORAGE
        // --------------------------------------------------

        // Guardamos el array actualizado.
        // MemoriaLocal está declarado en el ejercicio 3.
        MemoriaLocal.set("helpdesk_cola", tickets);


        // --------------------------------------------------
        // GUARDAR EN SESSIONSTORAGE
        // --------------------------------------------------

        // Registramos la hora de la última incidencia cerrada.
        sessionStorage.setItem(
            "ultimaAccion",
            new Date().toLocaleTimeString()
        );

    }

});