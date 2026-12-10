// Ej. 21 y 23: login y gestión del token.
import { leerDatosToken } from '../utils/token.js';

const KEY = 'jwt';

/* Ej. 21 – ¿sessionStorage o cookie HttpOnly + Secure?
 * - sessionStorage: cualquier script inyectado (XSS) puede leer el token con JS. Se borra al cerrar la pestaña.
 * - Cookie HttpOnly + Secure: JS NO puede leerla (inmune al robo por XSS) y solo viaja por HTTPS,
 *   pero hay que protegerla contra CSRF (SameSite). Es la opción más segura para producción.
 * Aquí usamos sessionStorage por ser didáctico y porque json-server no emite cookies. */
export const getToken = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };
export const setToken = t => { try { sessionStorage.setItem(KEY, t); } catch { /* storage bloqueado */ } };
export const clearToken = () => { try { sessionStorage.removeItem(KEY); } catch { /* idem */ } };

const b64url = obj => btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const USUARIOS = {
  'admin@centro.es': { password: 'admin', rol: 'admin' },
  'tecnico@centro.es': { password: 'tecnico', rol: 'tecnico' }
};

// Simula POST /login (json-server no tiene autenticación). Devuelve un JWT con forma header.payload.signature.
async function postLoginSimulado(email, password) {
  await new Promise(r => setTimeout(r, 400)); // latencia simulada
  const u = USUARIOS[email];
  if (!u || u.password !== password) {
    throw Object.assign(new Error('Credenciales incorrectas'), { status: 401 });
  }
  const ahora = Math.floor(Date.now() / 1000);
  const header = b64url({ alg: 'HS256', typ: 'JWT' });
  const payload = b64url({ sub: email, rol: u.rol, iat: ahora, exp: ahora + 900 }); // caduca en 15 min
  return { token: `${header}.${payload}.firma-simulada` };
}

export async function login(email, password) {
  const { token } = await postLoginSimulado(email.trim(), password);
  setToken(token);
  return leerDatosToken(token);
}

export const logout = clearToken;

// Devuelve los datos del usuario o null si no hay sesión / el token ha caducado.
export function sesionActual() {
  const token = getToken();
  if (!token) return null;
  const datos = leerDatosToken(token);
  if (!datos || datos.caducado) { clearToken(); return null; }
  return datos;
}
