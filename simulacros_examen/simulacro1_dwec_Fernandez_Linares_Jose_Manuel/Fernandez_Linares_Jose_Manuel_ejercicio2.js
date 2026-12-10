// EJERCICIO 2 - DOM, EVENTOS Y REGEX

// PATRONES REGULARES
const PATRONES = {
    matricula: /^\d{4}-[B-DF-HJ-NP-TV-Z]{3}$/,
    vin: /^[A-HJ-NPR-Z0-9]{17}$/,
    tarifa: /^\d+\.\d{2}$/
};

// ELEMENTOS DEL DOM
const formulario = document.getElementById("form-vehiculo");
const contenedorFlota = document.getElementById("contenedor-flota");

// MAIN: DELEGACIÓN DE EVENTOS
contenedorFlota.addEventListener("click", function(e) {
    const boton = e.target.closest(".btn-toggle");

    if (!boton || !contenedorFlota.contains(boton)) {
        return;
    }

    const matricula = boton.dataset.mat;

    const vehiculo = listaVehiculos.find(
        v => v.matricula === matricula
    );

    if (vehiculo) {
        vehiculo.disponible = !vehiculo.disponible;

        const tarjeta = boton.closest(".card");

        tarjeta.classList.toggle(
            "inactivo",
            !vehiculo.disponible
        );

        const estado = tarjeta.querySelectorAll("p")[4];

        estado.textContent = vehiculo.disponible
            ? "Disponible"
            : "No disponible";

        actualizarContador();

        AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos);

        try {
            const cambios = Number(
                sessionStorage.getItem("cambiosSesion") || 0
            );

            sessionStorage.setItem("cambiosSesion", cambios + 1);
        } catch (error) {
            console.error("Error en sessionStorage:", error);
        }

        console.log("Estado modificado:", matricula);
    }
});

// MAIN: VALIDACIÓN Y REGISTRO
formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const matricula = document.getElementById("in-matricula");
    const vin = document.getElementById("in-vin");
    const tarifa = document.getElementById("in-tarifa");

    const msgMatricula = document.getElementById("msg-matricula");
    const msgVin = document.getElementById("msg-vin");
    const msgTarifa = document.getElementById("msg-tarifa");

    const validoMatricula = PATRONES.matricula.test(matricula.value);
    const validoVin = PATRONES.vin.test(vin.value);
    const validoTarifa = PATRONES.tarifa.test(tarifa.value);

    if (validoMatricula) {
        matricula.classList.remove("input-mal");
        matricula.classList.add("input-bien");
        msgMatricula.textContent = "";
    } else {
        matricula.classList.remove("input-bien");
        matricula.classList.add("input-mal");
        msgMatricula.textContent = "Matrícula incorrecta";
    }

    if (validoVin) {
        vin.classList.remove("input-mal");
        vin.classList.add("input-bien");
        msgVin.textContent = "";
    } else {
        vin.classList.remove("input-bien");
        vin.classList.add("input-mal");
        msgVin.textContent = "VIN incorrecto";
    }

    if (validoTarifa) {
        tarifa.classList.remove("input-mal");
        tarifa.classList.add("input-bien");
        msgTarifa.textContent = "";
    } else {
        tarifa.classList.remove("input-bien");
        tarifa.classList.add("input-mal");
        msgTarifa.textContent = "Tarifa incorrecta";
    }

    if (validoMatricula && validoVin && validoTarifa) {
        const nuevoVehiculo = {
            matricula: matricula.value,
            vin: vin.value,
            modelo: "Nuevo vehículo",
            bateria: 100,
            km: 0,
            tarifaMinuto: parseFloat(tarifa.value),
            disponible: true
        };

        const existe = listaVehiculos.some(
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

        AlmacenFlota.guardar("dwec_flota_ev", listaVehiculos);

        formulario.reset();

        matricula.classList.remove("input-bien", "input-mal");
        vin.classList.remove("input-bien", "input-mal");
        tarifa.classList.remove("input-bien", "input-mal");

        console.log("Vehículo registrado correctamente");
    }
});

// FUNCIONES AUXILIARES

function renderizarFlota(listaVehiculos) {
    const contenedor = document.getElementById("contenedor-flota");
    const fragmento = document.createDocumentFragment();

    for (let i = 0; i < listaVehiculos.length; i++) {
        const vehiculo = listaVehiculos[i];

        const article = document.createElement("article");
        article.classList.add("card");

        if (vehiculo.bateria < 20) {
            article.classList.add("bateria-baja");
        } else {
            article.classList.add("bateria-ok");
        }

        if (vehiculo.disponible === false) {
            article.classList.add("inactivo");
        }

        const titulo = document.createElement("h3");
        titulo.textContent = vehiculo.matricula;

        const modelo = document.createElement("p");
        modelo.textContent = "Modelo: " + vehiculo.modelo;

        const bateria = document.createElement("p");
        bateria.textContent = "Batería: " + vehiculo.bateria + "%";

        const km = document.createElement("p");
        km.textContent = "Kilómetros: " + vehiculo.km;

        const tarifa = document.createElement("p");
        tarifa.textContent = "Tarifa: " + vehiculo.tarifaMinuto + " €/min";

        const estado = document.createElement("p");
        estado.textContent = vehiculo.disponible
            ? "Disponible"
            : "No disponible";

        const boton = document.createElement("button");
        boton.classList.add("btn-toggle");
        boton.dataset.mat = vehiculo.matricula;
        boton.textContent = "Cambiar Estado";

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

    contenedor.replaceChildren(fragmento);
    actualizarContador();
}

function actualizarContador() {
    const contador = listaVehiculos.reduce(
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