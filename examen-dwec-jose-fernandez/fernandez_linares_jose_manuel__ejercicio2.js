const REGLAS = {
    dni: /^\d{8}[A-Z]$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    cp: /^\d{5}$/
};
contenedorPedidos.addEventListener("click", id = "filas-pedidos", {

});

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const dni = document.getElementById("campo-dni");
    const email = document.getElementById("campo-email");
    const cp = document.getElementById("campo-cp");

    const validoDNI = REGLAS.dni.test(dni.value);
    const validoEMAIL = REGLAS.email.test(email.value);
    const validoCP = REGLAS.cp.test(cp.value);

    if (validoDNI) {
        dni.classList.remove("error-msg");
        dni.classList.add("campo-ok");
        dni.textContent = "";
    } else {
        dni.classList.remove("campo-ok");
        dni.classList.add("error-msg");
        dni.textContent = "span.error-msg";
    }

    if (validoEMAIL) {
        email.classList.remove("error-msg");
        email.classList.add("campo-ok");
        email.textContent = "";
    } else {
        email.classList.remove("campo-ok");
        email.classList.add("error-msg");
        email.textContent = "span.error-msg";
    }

    if (validoCP) {
        cp.classList.remove("error-msg");
        cp.classList.add("campo-ok");
        cp.textContent = "";
    } else {
        cp.classList.remove("campo-ok");
        cp.classList.add("error-msg");
        cp.textContent = "span.error-msg";
    }

    if (validoEMAIL && validoDNI && validoCP) {
        const nuevoCliente = {
            id: 0,
            cliente: "Nuevo pedido",
            email: email.value,
            dni: dni.value,
            cp: cp.value,
            unidades: 0,
            preciopUnitario: 0,
            estado: "preparacion"
        }
        const existe = listadoPedidos.some(
            pedido => pedido.dni === listadoPedidos.dni
        );

        if (existe) {
            msgDNI.textContent = "La matrícula ya existe";
            dni.classList.remove("input-bien");
            dni.classList.add("input-mal");
            return;
        }
        listaVehiculos.push(nuevoVehiculo);
        pintarPedidos(arrayPedidos)

        dni.classList.remove("campo-ok", "error-msg");
        email.classList.remove("campo-ok", "error-msg");
        cp.classList.remove("campo-ok", "error-msg");

        console.log("Pedido registrado correctamente");
    }
})

function pintarPedidos(arrayPedidos) {

}