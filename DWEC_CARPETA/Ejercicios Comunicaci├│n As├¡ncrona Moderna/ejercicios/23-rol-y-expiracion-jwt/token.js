// Ej. 23: lectura del payload de un JWT en el cliente.
// ⚠ Decodificar NO es verificar: el cliente nunca puede fiarse del rol; el servidor debe validar la firma.
export function leerDatosToken(token) {
  try {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/'); // base64url -> base64
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    const datos = JSON.parse(new TextDecoder().decode(bytes));
    return { ...datos, caducado: Date.now() >= datos.exp * 1000 };
  } catch {
    return null; // token mal formado
  }
}
