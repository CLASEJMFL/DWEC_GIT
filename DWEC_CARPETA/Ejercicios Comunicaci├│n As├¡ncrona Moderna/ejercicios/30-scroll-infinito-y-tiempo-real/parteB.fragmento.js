import { conectarSSE } from './services/realtime.js';

const desconectar = conectarSSE('http://localhost:4000/events', {
  onIncidenciaCerrada: ({ id, tecnico }) => {
    alert(`${tecnico ?? 'Un técnico'} cerró la incidencia #${id}`);
    cargar();                                            // refrescar el listado
  },
  onEstado: estado => console.info('[SSE]', estado)
});
// desconectar();  // para cerrar la conexión
