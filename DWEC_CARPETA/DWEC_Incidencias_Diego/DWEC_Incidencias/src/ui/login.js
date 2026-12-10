// src/ui/login.js
// Login SIMULADO 
const form = document.querySelector('#formLogin');
const aviso = document.querySelector('#aviso');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(form);
  const usuario = datos.get('usuario').trim();

  if (usuario.length < 3) {
    aviso.textContent = 'El usuario debe tener al menos 3 letras.';
    return;
  }

  const token = `fake-jwt.${btoa(usuario)}.${Date.now()}`;
  const almacen = datos.get('recordar') ? localStorage : sessionStorage;
  almacen.setItem('token', token);

  window.location.href = 'index.html';
});