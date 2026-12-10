/*
 * GUÍA DEL EJERCICIO 2 — FORMULARIO, DOM Y EVENTOS
 *
 * Este archivo valida los datos introducidos por el usuario, crea un objeto
 * vehículo y lo añade al array global listaVehiculos (declarado en ejercicio1).
 * Las expresiones regulares comprueban el formato; no sustituyen a las reglas
 * de negocio, por eso también se comprueba que la matrícula no esté repetida.
 *
 * renderizarFlota() convierte los objetos JavaScript en elementos HTML.
 * DocumentFragment permite construir las tarjetas fuera del DOM y añadirlas
 * de una sola vez. textContent se usa para insertar texto sin interpretarlo
 * como HTML.
 *
 * La delegación de eventos consiste en escuchar un único click en el
 * contenedor. El botón identifica el vehículo mediante data-mat; find()
 * recupera el objeto real y se modifica su propiedad disponible.
 */


// ==========================================
// EJERCICIO 2: DOM, EVENTOS Y REGEX
// ==========================================

// ------------------------------------------
// 1. PATRONES REGULARES
// ------------------------------------------

const PATRONES = {

    matricula: /^\d{4}-[B-DF-HJ-NP-TV-Z]{3}$/,

    vin: /^[A-HJ-NPR-Z0-9]{17}$/,

    tarifa: /^\d+\.\d{2}$/

};


// ------------------------------------------
// 2. VALIDACIÓN DEL FORMULARIO
// ------------------------------------------

const formulario = document.getElementById("form-vehiculo");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    let matricula = document.getElementById("in-matricula");
    let vin = document.getElementById("in-vin");
    let tarifa = document.getElementById("in-tarifa");

    let msgMatricula = document.getElementById("msg-matricula");
    let msgVin = document.getElementById("msg-vin");
    let msgTarifa = document.getElementById("msg-tarifa");

    // Comprobar expresiones regulares
    let validoMatricula = PATRONES.matricula.test(matricula.value);
    let validoVin = PATRONES.vin.test(vin.value);
    let validoTarifa = PATRONES.tarifa.test(tarifa.value);

    // MATRÍCULA
    if (validoMatricula) {

        matricula.classList.remove("input-mal");
        matricula.classList.add("input-bien");

        msgMatricula.textContent = "";

    } else {

        matricula.classList.remove("input-bien");
        matricula.classList.add("input-mal");

        msgMatricula.textContent = "Matrícula incorrecta";
    }

    // VIN / NUMERO BASTIDOR
    if (validoVin) {

        vin.classList.remove("input-mal");
        vin.classList.add("input-bien");

        msgVin.textContent = "";

    } else {

        vin.classList.remove("input-bien");
        vin.classList.add("input-mal");

        msgVin.textContent = "VIN incorrecto";

    }

    // TARIFA
    if (validoTarifa) {

        tarifa.classList.remove("input-mal");
        tarifa.classList.add("input-bien");

        msgTarifa.textContent = "";

    } else {

        tarifa.classList.remove("input-bien");
        tarifa.classList.add("input-mal");

        msgTarifa.textContent = "Tarifa incorrecta";

    }

    // Si todo es correcto, registrar vehículo
    if (validoMatricula && validoVin && validoTarifa) {

        let nuevoVehiculo = {

            matricula: matricula.value,
            vin: vin.value,
            modelo: "Nuevo vehículo",
            bateria: 100,
            km: 0,
            tarifaMinuto: parseFloat(tarifa.value),
            disponible: true

        };

        // Comprobar matrícula duplicada
        let existe = listaVehiculos.some(
            vehiculo => vehiculo.matricula === nuevoVehiculo.matricula
        );

        if (existe) {
            msgMatricula.textContent = "La matrícula ya existe";
            matricula.classList.remove("input-bien");
            matricula.classList.add("input-mal");
            return;
        }

        listaVehiculos.push(nuevoVehiculo);

        renderizarFlota(listaVehiculos);

        // Guardar cambios
        AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos);

        formulario.reset();

        // Limpiar clases
        matricula.classList.remove("input-bien", "input-mal");
        vin.classList.remove("input-bien", "input-mal");
        tarifa.classList.remove("input-bien", "input-mal");

        console.log("Vehículo registrado correctamente");

    }

});


// ------------------------------------------
// 3. RENDERIZAR FLOTA
// ------------------------------------------

function renderizarFlota(listaVehiculos) {

    const contenedor = document.getElementById("contenedor-flota");

    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < listaVehiculos.length; i++) {

        let vehiculo = listaVehiculos[i];

        let article = document.createElement("article");

        article.classList.add("card");

        if (vehiculo.bateria < 20) {

            article.classList.add("bateria-baja");

        } else {

            article.classList.add("bateria-ok");

        }

        if (vehiculo.disponible === false) {
            article.classList.add("inactivo");
        }

        // Matrícula
        let titulo = document.createElement("h3");
        titulo.textContent = vehiculo.matricula;

        // Modelo
        let modelo = document.createElement("p");
        modelo.textContent = "Modelo: " + vehiculo.modelo;

        // Batería
        let bateria = document.createElement("p");
        bateria.textContent = "Batería: " + vehiculo.bateria + "%";

        // Kilómetros
        let km = document.createElement("p");
        km.textContent = "Kilómetros: " + vehiculo.km;

        // Tarifa
        let tarifa = document.createElement("p");
        tarifa.textContent = "Tarifa: " + vehiculo.tarifaMinuto + " €/min";

        // Disponibilidad
        let estado = document.createElement("p");
        estado.textContent = vehiculo.disponible
            ? "Disponible"
            : "No disponible";

        // Botón
        let boton = document.createElement("button");

        boton.classList.add("btn-toggle");

        boton.dataset.mat = vehiculo.matricula;

        boton.textContent = "Cambiar Estado";

        // Añadir elementos
        article.append(
            titulo,
            modelo,
            bateria,
            km,
            tarifa,
            estado,
            boton
        );

        fragmento.appendChild(article);

    }

    // Una única inserción en el DOM
    contenedor.replaceChildren(fragmento);

    actualizarContador();
}


// ------------------------------------------
// 4. ACTUALIZAR CONTADOR CON REDUCE
// ------------------------------------------

function actualizarContador() {

    let contador = listaVehiculos.reduce(
        (total, vehiculo) => {

            if (vehiculo.disponible === true) {
                return total + 1;
            }

            return total;

        },
        0
    );

    document.getElementById("contador-operativos")
        .textContent = contador;
}


// ------------------------------------------
// 5. DELEGACIÓN DE EVENTOS
// ------------------------------------------

const contenedorFlota = document.getElementById("contenedor-flota");

contenedorFlota.addEventListener("click", function (e) {

    let boton = e.target.closest(".btn-toggle");

    if (!boton || !contenedorFlota.contains(boton)) {
        return;
    }

    let matricula = boton.dataset.mat;

    // Buscar vehículo
    let vehiculo = listaVehiculos.find(
        v => v.matricula === matricula
    );

    if (vehiculo) {

        // Cambiar disponibilidad
        vehiculo.disponible = !vehiculo.disponible;

        // Cambiar clase visual sin volver a crear las tarjetas
        let tarjeta = boton.closest(".card");

        tarjeta.classList.toggle(
            "inactivo",
            !vehiculo.disponible
        );

        // Actualizar texto del estado
        let estado = tarjeta.querySelectorAll("p")[4];

        estado.textContent = vehiculo.disponible
            ? "Disponible"
            : "No disponible";

        // Actualizar contador
        actualizarContador();

        // Guardar en localStorage
        AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos);

        // Contador de cambios de sesión
        try {

            let cambios = Number(
                sessionStorage.getItem("cambiosSesion") || 0
            );

            sessionStorage.setItem(
                "cambiosSesion",
                cambios + 1
            );

        } catch (error) {

            console.error("Error en sessionStorage:", error);

        }

        console.log("Estado modificado:", matricula);

    }

});