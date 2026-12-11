document.getElementById("btn-fetch-datos")
    .addEventListener("click", function () {
        compruebaPedidos();
    }
    );

document.getElementById("btn-abortar")
    .addEventListener("click", function () {
        if (controlador !== null) {
            controlador.abort();
        } else {
            document.getElementById("status-box").textContent = "No hay ninguna sincronización activa";
        }
    }
    );

document.getElementById("btn-auditoria")
    .addEventListener("click", function () {
        auditoriaPedidos();
    }
    );

async function auditoriaPedidos() {
    const promesas = [
        fetch("pedidos.json").then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("Error HTTP: " + respuesta.status);
            }
            return respuesta.json();
        }),
        new Promise(resolve => {
            setTimeout(() => { resolve({ servicio: 'Inventario Almacén Central', stockOk: true }); }, 800);
        }),
    ];
    const resultados = await Promise.allSettled(promesas);

    resultados.forEach((resultado, indice) => {
        if (resultado.status === "fulfilled") {
            if (indice === 0) {
                console.log("Pedidos JSON: respuesta correcta");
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


async function compruebaPedidos() {
    controlador = new AbortController();


    try {
        const respuesta = await fetch("pedidos.json", {
            signal: controlador.signal
        });

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const datos = await respuesta.json();

        listaVehiculos = datos;

        renderizarFlota(listaVehiculos);

        GestorStorage.guardar("dwec_flota_ev", listaVehiculos);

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