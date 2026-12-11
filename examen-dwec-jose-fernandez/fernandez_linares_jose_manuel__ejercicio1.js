let arrayPedidos = [];

fetch("pedidos.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error HTTP: " + response.status);
        }
        return response.json();
    })
    .then(datos => {
        arrayPedidos = datos;
        console.log("Vehículos cargados:", arrayPedidos);
    })
    .catch(error => {
        console.error("Error al cargar el JSON:", error.message);
    });

document.getElementById("btn-ejecutar-algoritmos")
    .addEventListener("click", function () {
        const pedido = calcularEstadisticasPedidos(arrayPedidos);
        const detalleCliente = obtenerIdentificadoresFormateados(arrayPedidos);

        console.log("===== PEDIDOS =====");
        console.log(pedido.pedidosValidos);
        console.log(pedido.importeMasAlto);
        console.log(pedido.media.toFixed(2));
        console.log("===== CLIENTE =====");
        console.table(detalleCliente);
    }
    );


function calcularEstadisticasPedidos(arrayPedidos) {
    let importe = 0;
    let pedidosValidos = 0;
    let importeMasAlto;
    let media;
    let sumaprecioUnitario = 0;



    for (let i = 0; i < arrayPedidos.length; i++) {
        const pedido = arrayPedidos[i];

        sumaprecioUnitario += pedido.precioUnitario;

        if (pedido.estado !== "anulado") {
            if (pedido.unidades > 5) {
                importe = (pedido.unidades * pedido.precioUnitario) * 0.10;
            } else {
                importe = (pedido.unidades * pedido.precioUnitario);
            }
        }
        if (importeMasAlto == null || importeMasAlto < importe) {
            importeMasAlto = importe;
        }
        pedidosValidos++;

        if (arrayPedidos.length > 0) {
            media = sumaprecioUnitario / arrayPedidos.length;
        } else {
            media = 0;
        }
    }
    return {
        pedidosValidos: pedidosValidos,
        importeMasAlto: importeMasAlto,
        media: media
    };
}

function obtenerIdentificadoresFormateados(arrayPedidos) {
    return arrayPedidos
        .filter(pedido => pedido.estado == "anulado")
        .map(pedido => {
            const cliente = pedido.cliente.trim().toUpperCase();
            const clienteCP = pedido.cp.trim();
            const clienteDNI = pedido.dni;
            return `[${pedido.cliente.toUpperCase()}] ${cliente} - [CP: ${clienteCP} - DNI: ${clienteDNI}]`;
        });
}