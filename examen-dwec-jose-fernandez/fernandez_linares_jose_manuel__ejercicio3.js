/* 

2. Persistencia bidireccional con caducidad: Actualiza localStorage bajo la clave 'dwec_pedidos_hardware' cada vez que se carguen o anulen pedidos. Al cargar la web
( DOMContentLoaded ), lee el objeto guardado; si existe y tiene menos de 10 minutos desde su
timestamp , extrae .pedidos y llama a pintarPedidos() (si ha caducado, elimínalo con
removeItem ).

3. Control de tiempo en sessionStorage: Al entrar a la web, guarda la hora actual ( Date.now() ) en
sessionStorage bajo la clave 'loginTimestamp' . Implementa auditarTiempoSesion()
*/

const GestorStorage = {

    guardar: function (clave, arrayDatos) {
        const datos = JSON.stringify(arrayDatos);
        return {
            timestamp: Date.now(),
            pedidos: arrayDatos,
        }
        localStorage.setItem(clave, datos);
        console.log("Datos guardados correctamente");
    },

    leer: function (clave) {
        try {
            const datos = localStorage.getItem(clave);

            if (datos === null) {
                return null;
            }

            return JSON.parse(datos);

        } catch (error) {
            return null;
        }
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const datosGuardados = GestorStorage.leer("dwec_pedidos_hardware");


});
