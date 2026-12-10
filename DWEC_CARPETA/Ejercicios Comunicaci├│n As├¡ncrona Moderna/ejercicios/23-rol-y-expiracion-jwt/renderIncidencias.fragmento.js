import { getToken } from '../services/authService.js';
import { leerDatosToken } from '../utils/token.js';

// Dentro de la función que crea cada tarjeta:
const datos = leerDatosToken(getToken() ?? '');
if (datos && !datos.caducado && datos.rol === 'admin') {
  const btnDel = document.createElement('button');
  btnDel.type = 'button';
  btnDel.textContent = 'Eliminar';
  btnDel.dataset.accion = 'eliminar';
  card.append(btnDel);
}
