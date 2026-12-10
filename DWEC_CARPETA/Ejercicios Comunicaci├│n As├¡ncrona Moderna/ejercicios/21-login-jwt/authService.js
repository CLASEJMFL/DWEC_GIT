const KEY = 'jwt';
export const getToken = () => sessionStorage.getItem(KEY);
export const setToken = t => sessionStorage.setItem(KEY, t);
export const clearToken = () => sessionStorage.removeItem(KEY);

const b64url = obj => btoa(JSON.stringify(obj)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// Simula POST /login
async function postLoginSimulado(email, password) {
  await new Promise(r => setTimeout(r, 400));
  if (!(email === 'admin@centro.es' && password === 'admin')) {
    throw new Error('Credenciales incorrectas');
  }
  const ahora = Math.floor(Date.now() / 1000);
  const header = b64url({ alg: 'HS256', typ: 'JWT' });
  const payload = b64url({ sub: email, rol: 'admin', exp: ahora + 900 });   // caduca en 15 min
  return { token: `${header}.${payload}.firma-simulada` };
}

export async function login(email, password) {
  const { token } = await postLoginSimulado(email, password);
  setToken(token);                                       // sessionStorage: se borra al cerrar la pestaña
}
