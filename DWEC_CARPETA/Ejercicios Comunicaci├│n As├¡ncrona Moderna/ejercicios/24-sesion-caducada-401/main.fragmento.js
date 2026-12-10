window.addEventListener('sesion-expirada', () => {
  alert('Tu sesión ha caducado');
  document.querySelector('#dlgLogin').showModal();
});
